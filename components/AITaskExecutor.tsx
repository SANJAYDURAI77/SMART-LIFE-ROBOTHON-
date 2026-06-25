
import React, { useState } from 'react';
import { Calendar, Clock, Sparkles } from 'lucide-react';

interface AITaskExecutorProps {
  onTaskScheduled: () => void;
}

const AITaskExecutor: React.FC<AITaskExecutorProps> = ({ onTaskScheduled }) => {
  const [time, setTime] = useState("09:00");
  const [taskName, setTaskName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSchedule = () => {
    if (!taskName) return;
    setIsLoading(true);
    // Simulate AI thinking
    setTimeout(() => {
      setIsLoading(false);
      onTaskScheduled();
      setTaskName("");
    }, 1200);
  };

  return (
    <div className="glass rounded-[24px] p-6 border-white/10">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-amber-400" />
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Task Executor</span>
      </div>
      
      <h3 className="text-xl font-bold mb-4">AI Scheduling</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5 ml-1">What should AI execute?</label>
          <input 
            type="text" 
            placeholder="e.g. Optimize grid energy consumption"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-amber-500/40"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-xs font-medium text-slate-500 mb-1.5 ml-1">Time</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="time" 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-amber-500/40"
              />
            </div>
          </div>
          <div className="flex-1">
             <label className="block text-xs font-medium text-slate-500 mb-1.5 ml-1">Frequency</label>
             <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <select className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-amber-500/40 appearance-none">
                <option>Once</option>
                <option>Daily</option>
                <option>Weekly</option>
              </select>
             </div>
          </div>
        </div>

        <button 
          onClick={handleSchedule}
          disabled={isLoading || !taskName}
          className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
            isLoading ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              AI Planning...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Schedule Agent
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AITaskExecutor;
