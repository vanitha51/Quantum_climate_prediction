import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FileUpload from './FileUpload';
import ModelControl from './ModelControl';
import PerformanceCharts from './PerformanceCharts';
import ComparisonPanel from './ComparisonPanel';
import FutureScope from './FutureScope';

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [modelType, setModelType] = useState('quantum');
  const [isTraining, setIsTraining] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultsAvailable, setResultsAvailable] = useState(false);
  
  // Results state
  const [chartData, setChartData] = useState([]);
  const [metrics, setMetrics] = useState({ rmse_quantum: 0, rmse_classical: 0, preview: null });

  const handleFileUpload = (uploadedFile) => {
    setFile(uploadedFile);
  };

  const handleTrainModel = async () => {
    if (!file) return;
    setIsTraining(true);
    setProgress(0);
    setResultsAvailable(false);
    
    // Start fake progress while backend works
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return 90; // hold at 90% until backend is done
        return prev + Math.floor(Math.random() * 10) + 2;
      });
    }, 500);

    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/predict', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      setChartData(data.data);
      setMetrics({
        rmse_quantum: data.rmse_quantum,
        rmse_classical: data.rmse_classical,
        preview: data.preview
      });
      
      clearInterval(interval);
      setProgress(100);
      
      setTimeout(() => {
        setIsTraining(false);
        setResultsAvailable(true);
      }, 500);
      
    } catch (error) {
      console.error("Error training model:", error);
      clearInterval(interval);
      setIsTraining(false);
      alert("Error training model. Make sure the backend is running.");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column - Controls & Info */}
        <div className="w-full lg:w-1/3 space-y-6 flex flex-col">
          <FileUpload onUpload={handleFileUpload} file={file} previewData={metrics.preview} />
          
          <ModelControl 
            modelType={modelType} 
            setModelType={setModelType} 
            isTraining={isTraining}
            progress={progress}
            onTrain={handleTrainModel}
            disabled={!file}
          />
          
          <FutureScope />
        </div>

        {/* Right Column - Visualizations & Comparisons */}
        <div className="w-full lg:w-2/3 space-y-6 flex flex-col">
          {resultsAvailable ? (
            <>
              <PerformanceCharts 
                currentModel={modelType} 
                data={chartData} 
                rmseQuantum={metrics.rmse_quantum} 
                rmseClassical={metrics.rmse_classical} 
              />
              <ComparisonPanel metrics={metrics} />
            </>
          ) : (
            <div className="glass-panel flex-1 min-h-[500px] flex items-center justify-center text-quantum-400 p-8 text-center border-dashed border-2 border-white/10">
              <div>
                <div className="text-6xl mb-4">📊</div>
                <h3 className="text-xl font-semibold text-white mb-2">Awaiting Model Training</h3>
                <p>Upload your climate dataset and train the model to view predictions and comparisons.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
