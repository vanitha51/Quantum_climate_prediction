import React from 'react';
import { GitCompare, Lightbulb } from 'lucide-react';

export default function ComparisonPanel({ metrics }) {
  const { rmse_quantum, rmse_classical } = metrics;
  
  const isQuantumBetter = rmse_quantum < rmse_classical;
  
  let insight1 = isQuantumBetter 
    ? `The Quantum Model outperformed the Classical model with an RMSE of ${rmse_quantum?.toFixed(4)}, capturing non-linear climate features more effectively.`
    : `The Classical Model showed superior performance with an RMSE of ${rmse_classical?.toFixed(4)} on this specific dataset segment.`;
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="glass-panel p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <GitCompare className="mr-2 text-neon-purple" size={20} />
          Performance Comparison
        </h2>
        <div className="space-y-4">
          <div className={`flex justify-between items-center p-4 rounded-lg bg-black/20 border ${isQuantumBetter ? 'border-neon-blue/50' : 'border-white/10'} relative overflow-hidden group`}>
            <div className={`absolute inset-0 ${isQuantumBetter ? 'bg-neon-blue/5' : ''} opacity-0 group-hover:opacity-100 transition-opacity`} />
            <div className="relative z-10">
              <p className="text-sm text-quantum-300">Quantum Neural Network</p>
              <p className={`text-2xl font-bold mt-1 ${isQuantumBetter ? 'text-neon-blue' : 'text-quantum-200'}`}>
                {rmse_quantum ? `RMSE: ${rmse_quantum.toFixed(4)}` : 'N/A'}
              </p>
            </div>
            {isQuantumBetter && <div className="text-neon-blue text-xs border border-neon-blue/30 px-2 py-1 rounded-full relative z-10">BEST</div>}
          </div>
          
          <div className={`flex justify-between items-center p-4 rounded-lg bg-black/20 border ${!isQuantumBetter ? 'border-blue-400/50' : 'border-white/10'} relative overflow-hidden group`}>
             <div className={`absolute inset-0 ${!isQuantumBetter ? 'bg-blue-400/5' : ''} opacity-0 group-hover:opacity-100 transition-opacity`} />
            <div className="relative z-10">
              <p className="text-sm text-quantum-300">Classical Model</p>
              <p className={`text-2xl font-bold mt-1 ${!isQuantumBetter ? 'text-blue-400' : 'text-quantum-200'}`}>
                {rmse_classical ? `RMSE: ${rmse_classical.toFixed(4)}` : 'N/A'}
              </p>
            </div>
            {!isQuantumBetter && <div className="text-blue-400 text-xs border border-blue-400/30 px-2 py-1 rounded-full relative z-10">BEST</div>}
          </div>
        </div>
      </div>

      <div className="glass-panel p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Lightbulb className="mr-2 text-yellow-400" size={20} />
          AI Insights
        </h2>
        <div className="prose prose-invert max-w-none text-sm text-quantum-300 space-y-3">
          <p>
            {insight1}
          </p>
          <p>
            <strong>Observation:</strong> The Strong Entangling Layers in the QNN map the data points into a high-dimensional Hilbert space.
          </p>
          <p>
            <strong>Recommendation:</strong> {isQuantumBetter ? 'Deploy the Quantum Model for early-warning systems, as its predictive accuracy is superior.' : 'Use the Classical Model for this dataset, as it avoids overfitting the current noise levels.'}
          </p>
        </div>
      </div>
    </div>
  );
}
