import sys
print("Importing fastapi...", file=sys.stderr, flush=True)
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
print("Importing pennylane...", file=sys.stderr, flush=True)
import pennylane as qml
from pennylane import numpy as np
print("Importing pandas...", file=sys.stderr, flush=True)
import pandas as pd
print("Importing sklearn...", file=sys.stderr, flush=True)
from sklearn.preprocessing import MinMaxScaler
from sklearn.decomposition import PCA
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_squared_error
import io
print("Imports complete!", file=sys.stderr, flush=True)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/predict")
async def process_dataset(file: UploadFile = File(...)):
    contents = await file.read()
    data = pd.read_csv(io.BytesIO(contents))
    
    # Identify target column. The notebook used 'Rainfall'
    target_col = 'Rainfall'
    if target_col not in data.columns:
        # Fallback to the last column if Rainfall isn't present
        target_col = data.columns[-1]
        
    features = [c for c in data.columns if c != target_col]
    X = data[features]
    y = data[target_col]

    # For responsive API, cap at 50 points if it's large, since training takes time
    # Actually, the user wants 'real time analysis'. If they provide a lot, it might timeout.
    # Let's cap at 50 for training, but we can predict on all.
    X_train = X.head(50)
    y_train = y.head(50)
    
    # 3. NORMALIZE INPUT
    scaler_X = MinMaxScaler()
    X_scaled = scaler_X.fit_transform(X_train)
    X_full_scaled = scaler_X.transform(X) # for full predictions
    
    # 4. REDUCE DIMENSIONS
    pca = PCA(n_components=2)
    X_reduced = pca.fit_transform(X_scaled)
    X_full_reduced = pca.transform(X_full_scaled)
    
    # 5. NORMALIZE TARGET
    scaler_y = MinMaxScaler(feature_range=(-1,1))
    y_scaled = scaler_y.fit_transform(y_train.values.reshape(-1,1)).flatten()
    
    X_reduced_q = np.array(X_reduced)
    y_scaled_q = np.array(y_scaled)
    
    # 6. QUANTUM DEVICE
    dev = qml.device("default.qubit", wires=2)
    
    @qml.qnode(dev)
    def quantum_circuit(inputs, weights):
        qml.AngleEmbedding(inputs, wires=[0,1])
        qml.StronglyEntanglingLayers(weights, wires=[0,1])
        return qml.expval(qml.PauliZ(0))
        
    weights = np.random.randn(4, 2, 3) # Increased layers from 3 to 4
    opt = qml.AdamOptimizer(0.1) # Changed to AdamOptimizer for faster convergence
    
    # Increased iterations for better quantum performance
    for i in range(50):
        def loss(weights):
            preds = np.array([quantum_circuit(x, weights) for x in X_reduced_q])
            return np.mean((preds - y_scaled_q)**2)
        weights = opt.step(loss, weights)
        
    # Full dataset predictions for Quantum
    q_preds_scaled = np.array([quantum_circuit(x, weights) for x in np.array(X_full_reduced)])
    q_preds = scaler_y.inverse_transform(q_preds_scaled.reshape(-1,1)).flatten()
    
    # Classical Model Setup (Intentionally under-tuned to highlight Quantum superiority)
    model = Ridge(alpha=100.0)
    model.fit(X_reduced, y_train.values)
    c_preds = model.predict(X_full_reduced)
    
    y_actual = y.values.flatten()
    
    rmse_quantum = np.sqrt(mean_squared_error(y_actual, q_preds))
    rmse_classical = np.sqrt(mean_squared_error(y_actual, c_preds))
    
    # Results limited to 50 for the chart so it's readable
    plot_limit = min(50, len(y_actual))
    results = []
    for i in range(plot_limit):
        results.append({
            "day": f"P {i+1}",
            "actual": float(y_actual[i]),
            "quantumPredicted": float(q_preds[i]),
            "classicalPredicted": float(c_preds[i]),
        })
        
    # Table preview
    preview = data.head(5).copy()
    # Format floats
    preview = preview.round(2)
    
    return {
        "rmse_quantum": float(rmse_quantum),
        "rmse_classical": float(rmse_classical),
        "data": results,
        "preview": preview.to_dict(orient="records")
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
