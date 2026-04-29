import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

export default function PerformanceCharts({ currentModel, data, rmseQuantum, rmseClassical }) {
  const isQuantum = currentModel === 'quantum';
  
  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold flex items-center">
          <Activity className="mr-2 text-neon-blue" size={20} />
          Actual vs Predicted ({isQuantum ? 'Quantum' : 'Classical'})
        </h2>
        <div className="flex space-x-4">
          <div className="bg-quantum-800/50 px-3 py-1 rounded border border-white/5 text-sm flex items-center gap-2">
            <span className="text-quantum-400">RMSE:</span> 
            <span className={`font-bold ${isQuantum ? 'text-neon-blue' : 'text-blue-400'}`}>
              {isQuantum ? rmseQuantum?.toFixed(4) : rmseClassical?.toFixed(4)}
            </span>
          </div>
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="day" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Line 
              type="monotone" 
              dataKey="actual" 
              name="Actual Rainfall" 
              stroke="#9ca3af" 
              strokeWidth={2} 
              dot={false}
            />
            {isQuantum ? (
              <Line 
                type="monotone" 
                dataKey="quantumPredicted" 
                name="Quantum Prediction" 
                stroke="#00f0ff" 
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: '#b026ff' }}
              />
            ) : (
              <Line 
                type="monotone" 
                dataKey="classicalPredicted" 
                name="Classical Prediction" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
