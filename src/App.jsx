import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import { Activity } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  return (
    <div className="min-h-screen bg-quantum-900 text-white relative overflow-hidden font-sans">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-10 w-full border-b border-white/10 glass-panel bg-quantum-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center cursor-pointer group" onClick={() => setCurrentPage('landing')}>
              <Activity className="h-8 w-8 text-neon-blue mr-3 group-hover:animate-pulse" />
              <span className="font-bold text-xl tracking-wider text-gradient">Q-Climate</span>
            </div>
            <div className="flex space-x-4">
              <button 
                onClick={() => setCurrentPage('dashboard')}
                className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium border ${currentPage === 'dashboard' ? 'bg-white/10 border-neon-blue/50' : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-neon-blue/30'}`}
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        {currentPage === 'landing' ? (
          <LandingPage onGetStarted={() => setCurrentPage('dashboard')} />
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  );
}

export default App;
