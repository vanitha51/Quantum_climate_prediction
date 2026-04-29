import React from 'react';
import { Info, ExternalLink } from 'lucide-react';

export default function FutureScope() {
  return (
    <div className="glass-panel p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <Info className="mr-2 text-neon-blue" size={20} />
        Why Quantum ML?
      </h2>
      <div className="space-y-4 text-sm text-quantum-300">
        <p className="leading-relaxed">
          Quantum Machine Learning leverages superposition and entanglement to explore vast parameter spaces exponentially faster than classical computers. This allows for processing multi-dimensional climate features simultaneously.
        </p>
        <div className="pt-2 border-t border-white/10">
          <strong className="text-white block mb-2">Real-world Applications:</strong>
          <ul className="space-y-2">
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-blue mt-1.5 mr-2 flex-shrink-0" />
              <span>Hyper-local weather forecasting for agriculture</span>
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-purple mt-1.5 mr-2 flex-shrink-0" />
              <span>Disaster management & early warnings for extreme events</span>
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-pink mt-1.5 mr-2 flex-shrink-0" />
              <span>Long-term atmospheric carbon pattern recognition</span>
            </li>
          </ul>
        </div>
        <button className="flex items-center text-neon-blue hover:text-white transition-colors mt-4 text-xs font-medium uppercase tracking-wider">
          Read Research Paper <ExternalLink size={14} className="ml-1" />
        </button>
      </div>
    </div>
  );
}
