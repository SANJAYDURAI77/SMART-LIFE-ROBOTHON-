
import React, { useState } from 'react';
import { Check, ClipboardList } from 'lucide-react';
import { Task } from '../types';

const INITIAL_TASKS: Task[] = [
  { id: '1', label: 'Morning Meditation', completed: true, time: '07:00' },
  { id: '2', label: 'Nutrient Intake', completed: true, time: '08:30' },
  { id: '3', label: 'System Security Sync', completed: false, time: '10:00' },
  { id: '4', label: 'Climate Optimization', completed: false, time: '14:00' },
  { id: '5', label: 'Sleep Hygiene Mode', completed: false, time: '22:00' },
];

const DailyRoutineTracker: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercentage = (completedCount / tasks.length) * 100;

  return (
    <div className="glass rounded-[24px] p-6 border-white/10 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
           <ClipboardList className="w-4 h-4 text-teal-400" />
           <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Daily Routine</h3>
        </div>
        <span className="text-xs font-bold text-teal-400 bg-teal-400/10 px-2 py-1 rounded-lg">
          {Math.round(progressPercentage)}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-800 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-teal-400 transition-all duration-700 shadow-[0_0_10px_rgba(45,212,191,0.5)]" 
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="flex-1 space-y-6 relative ml-2">
        {/* Timeline Line */}
        <div className="absolute left-[13px] top-2 bottom-2 w-px bg-slate-800" />

        {tasks.map((task) => (
          <div key={task.id} className="flex gap-4 group cursor-pointer" onClick={() => toggleTask(task.id)}>
            <div className="relative z-10">
              <div className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all ${
                task.completed 
                ? 'bg-teal-400 border-teal-400' 
                : 'bg-slate-900 border-slate-700 group-hover:border-slate-500'
              }`}>
                {task.completed && <Check className="w-4 h-4 text-slate-950 stroke-[3px]" />}
              </div>
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold transition-colors ${task.completed ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                  {task.label}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">{task.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyRoutineTracker;
