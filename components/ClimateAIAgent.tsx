
import React, { useState } from 'react';
import { Thermometer, Wind, Droplets, Zap } from 'lucide-react';

const ClimateAIAgent: React.FC = () => {
  const [temp, setTemp] = useState(22);
  const [isSmartMode, setIsSmartMode] = useState(false);

  return (
    <div className={`glass relative rounded-[24px] p-6 transition-all duration-500 overflow-hidden ${isSmartMode ? 'glow-cyan border-cyan-500/30' : 'border-white/10'}`}>
      {/* Wave Background Refinement */}
      {isSmartMode && (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
          <div className="wave-bg h-full w-full" />
        </div>
      )}

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Thermometer className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Climate Agent</span>
            </div>
            <h3 className="text-xl font-bold">Living Room</h3>
          </div>
          <div className="flex items-center gap-2">
            {isSmartMode && (
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-[10px] font-bold text-emerald-400 border border-emerald-500/20 animate-pulse">
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                LIVE DATA
              </span>
            )}
            <div className={`p-2 rounded-xl ${isSmartMode ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500'}`}>
              <Zap className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-4">
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* SVG Circular Gauge */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-800"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={552}
                strokeDashoffset={552 - (552 * (temp / 40))}
                strokeLinecap="round"
                className={`transition-all duration-700 ${isSmartMode ? 'text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'text-slate-400'}`}
              />
            </svg>
            <div className="text-center">
              <span className="text-6xl font-black tracking-tighter">{temp}</span>
              <span className="text-2xl font-light text-slate-500">°C</span>
              <div className="flex items-center justify-center gap-1 mt-1 text-slate-400">
                <Droplets className="w-3 h-3" />
                <span className="text-xs">42% Hum.</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4 w-full">
            <button 
              onClick={() => setTemp(t => Math.max(16, t - 1))}
              className="flex-1 glass py-2 rounded-xl hover:bg-slate-800 transition-colors text-2xl"
            >
              -
            </button>
            <button 
              onClick={() => setTemp(t => Math.min(32, t + 1))}
              className="flex-1 glass py-2 rounded-xl hover:bg-slate-800 transition-colors text-2xl"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
               <Wind className="w-4 h-4 text-slate-400" />
             </div>
             <div>
               <p className="text-xs font-medium">Smart Moderate</p>
               <p className="text-[10px] text-slate-500">AI adjusts flow</p>
             </div>
          </div>
          <button 
            onClick={() => setIsSmartMode(!isSmartMode)}
            className={`w-12 h-6 rounded-full relative transition-colors duration-300 focus:outline-none ${isSmartMode ? 'bg-cyan-500' : 'bg-slate-800'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${isSmartMode ? 'translate-x-7' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClimateAIAgent;
