import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, Activity, Zap } from 'lucide-react';

export default function LandingPage({ onGetStarted }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center text-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <div className="inline-flex justify-center p-4 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(176,38,255,0.2)]">
          <BrainCircuit className="h-12 w-12 text-neon-purple animate-pulse-slow" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Quantum Machine Learning for <br className="hidden md:block" />
          <span className="text-gradient">Climate Data Prediction</span>
        </h1>
        
        <p className="text-xl text-quantum-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Harness the power of quantum computing to process complex climate datasets. 
          Compare state-of-the-art quantum neural networks against classical models in real-time.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onGetStarted}
          className="group relative px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl font-semibold text-lg overflow-hidden transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(176,38,255,0.5)]"
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="flex items-center">
            Get Started <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto w-full">
        {[
          { icon: <Activity className="h-8 w-8" />, title: "Real-time Processing", desc: "Upload CSVs and process large datasets instantly." },
          { icon: <BrainCircuit className="h-8 w-8" />, title: "Quantum Models", desc: "Utilize simulated QNNs for superior pattern recognition." },
          { icon: <Zap className="h-8 w-8" />, title: "Actionable Insights", desc: "Generate human-readable explanations from complex data." }
        ].map((feature, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 + idx * 0.1 }}
            className="glass-panel p-8 text-left hover:border-neon-blue/30 transition-colors group cursor-default"
          >
            <div className="text-neon-blue mb-6 p-3 bg-white/5 rounded-lg inline-block group-hover:scale-110 transition-transform">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
            <p className="text-quantum-400 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
