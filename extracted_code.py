# 1. IMPORTS
import pennylane as qml
from pennylane import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import MinMaxScaler
from sklearn.decomposition import PCA

# 2. LOAD DATA
data = pd.read_csv("climate_dataset.csv")

X = data[['Temperature','Humidity','Pressure']]
y = data['Rainfall']

# 3. NORMALIZE INPUT
scaler_X = MinMaxScaler()
X_scaled = scaler_X.fit_transform(X)

# 4. REDUCE DIMENSIONS (IMPORTANT FOR QUANTUM)
pca = PCA(n_components=2)
X_reduced = pca.fit_transform(X_scaled)

# 5. NORMALIZE TARGET TO [-1, 1]
scaler_y = MinMaxScaler(feature_range=(-1,1))
y = scaler_y.fit_transform(y.values.reshape(-1,1)).flatten()

# convert to pennylane numpy
X_reduced = np.array(X_reduced)
y = np.array(y)

# 6. QUANTUM DEVICE
dev = qml.device("default.qubit", wires=2)

# 7. IMPROVED QUANTUM CIRCUIT
@qml.qnode(dev)
def quantum_circuit(inputs, weights):
    qml.AngleEmbedding(inputs, wires=[0,1])
    qml.StronglyEntanglingLayers(weights, wires=[0,1])
    return qml.expval(qml.PauliZ(0))

# 8. INITIALIZE WEIGHTS
weights = np.random.randn(3, 2, 3)

# 9. OPTIMIZER
opt = qml.GradientDescentOptimizer(0.1)

# 10. TRAINING
for i in range(200):

    def loss(weights):
        preds = np.array([quantum_circuit(x, weights) for x in X_reduced])
        return np.mean((preds - y)**2)

    weights = opt.step(loss, weights)

    if i % 10 == 0:
        print("Iteration:", i, "Loss:", loss(weights))

print("Training completed")

# 11. PREDICTIONS
predictions = np.array([quantum_circuit(x, weights) for x in X_reduced])

# convert predictions back to original scale
predictions = scaler_y.inverse_transform(predictions.reshape(-1,1)).flatten()

# original y for plotting
y_actual = scaler_y.inverse_transform(y.reshape(-1,1)).flatten()

# 12. PLOT
plt.figure(figsize=(10,5))
plt.plot(y_actual, label="Actual", marker='o')
plt.plot(predictions, label="Predicted", marker='x')
plt.legend()
plt.title("Quantum Climate Prediction")
plt.xlabel("Data Points")
plt.ylabel("Rainfall")
plt.show()

from sklearn.metrics import mean_squared_error
import numpy as np

# RMSE
rmse_quantum = np.sqrt(mean_squared_error(y_actual, predictions))

print("Quantum Model RMSE:", rmse_quantum)

from sklearn.linear_model import LinearRegression

# use same reduced features
model = LinearRegression()
model.fit(X_reduced, y_actual)

# predictions
classical_preds = model.predict(X_reduced)

rmse_classical = np.sqrt(mean_squared_error(y_actual, classical_preds))

print("Classical Model RMSE:", rmse_classical)

import matplotlib.pyplot as plt

plt.figure(figsize=(12,6))

plt.plot(y_actual, label="Actual", marker='o')
plt.plot(predictions, label="Quantum Predicted", marker='x')
plt.plot(classical_preds, label="Classical Predicted", linestyle='--')

plt.legend()
plt.title("Quantum vs Classical Climate Prediction")
plt.xlabel("Data Points")
plt.ylabel("Rainfall")
plt.show()



