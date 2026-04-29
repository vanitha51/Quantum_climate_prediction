import React from 'react';
import { Cpu, BrainCircuit, Play } from 'lucide-react';

export default function ModelControl({ modelType, setModelType, isTraining, progress, onTrain, disabled }) {
  return (
    <div className="glass-panel p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <Cpu className="mr-2 text-neon-purple" size={20} />
        Model Selection
      </h2>
      
      <div className="flex bg-black/40 rounded-lg p-1 mb-6">
        <button
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center
            ${modelType === 'quantum' ? 'bg-gradient-to-r from-neon-purple/80 to-neon-blue/80 shadow-lg text-white' : 'text-quantum-400 hover:text-white'}`}
          onClick={() => setModelType('quantum')}
          disabled={isTraining}
        >
          <BrainCircuit size={16} className="mr-2" /> Quantum (QNN)
        </button>
        <button
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center
            ${modelType === 'classical' ? 'bg-quantum-700 shadow-lg text-white' : 'text-quantum-400 hover:text-white'}`}
          onClick={() => setModelType('classical')}
          disabled={isTraining}
        >
          <Cpu size={16} className="mr-2" /> Classical (LSTM)
        </button>
      </div>

      <div className="space-y-4">
        <button
          onClick={onTrain}
          disabled={disabled || isTraining}
          className={`w-full py-3 rounded-lg font-bold flex items-center justify-center transition-all
            ${disabled ? 'bg-quantum-800 text-quantum-500 cursor-not-allowed' : 
              isTraining ? 'bg-quantum-700 text-neon-blue' : 
              'bg-white/10 hover:bg-white/20 border border-white/20 hover:border-neon-blue/50 shadow-[0_0_15px_rgba(0,0,0,0.2)] text-white'}`}
        >
          {isTraining ? 'Training in Progress...' : <><Play size={18} className="mr-2" fill="currentColor" /> Train Model</>}
        </button>

        {isTraining && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-quantum-300">
              <span>{modelType === 'quantum' ? 'Optimizing qubits...' : 'Updating weights...'}</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-quantum-800 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${modelType === 'quantum' ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-blue-500'}`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
