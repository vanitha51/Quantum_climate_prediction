import React, { useState, useRef } from 'react';
import { UploadCloud, FileJson, CheckCircle } from 'lucide-react';

export default function FileUpload({ onUpload, file, previewData }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="glass-panel p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <FileJson className="mr-2 text-neon-blue" size={20} />
        Dataset Upload
      </h2>
      
      {!file ? (
        <div 
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer
            ${isDragging ? 'border-neon-blue bg-neon-blue/5' : 'border-quantum-600 hover:border-quantum-400 bg-black/20'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleChange}
            accept=".csv"
            className="hidden"
          />
          <div className="flex flex-col items-center pointer-events-none">
            <UploadCloud className="h-10 w-10 text-quantum-400 mb-4" />
            <p className="font-medium mb-1">Click or drag CSV file here</p>
            <p className="text-sm text-quantum-400">Supported features: Temp, Humidity, Pressure</p>
          </div>
        </div>
      ) : (
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center text-green-400">
              <CheckCircle size={20} className="mr-2" />
              <span className="font-medium truncate max-w-[150px]">{file.name}</span>
            </div>
            <span className="text-xs text-quantum-400 bg-quantum-800 px-2 py-1 rounded">
              {(file.size / 1024).toFixed(1)} KB
            </span>
          </div>
          
          {previewData ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-quantum-300 uppercase bg-quantum-800/50">
                  <tr>
                    {Object.keys(previewData[0]).map((key, i) => (
                      <th key={key} className={`px-3 py-2 ${i===0 ? 'rounded-tl-lg':''} ${i===Object.keys(previewData[0]).length-1 ? 'rounded-tr-lg':''}`}>
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {previewData.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((val, j) => (
                        <td key={j} className="px-3 py-2 text-quantum-200">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-quantum-300">File ready for training.</p>
          )}
        </div>
      )}
    </div>
  );
}
