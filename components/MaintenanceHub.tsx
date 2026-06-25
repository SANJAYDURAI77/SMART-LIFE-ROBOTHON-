
import React from 'react';
import { Home, Shirt, Info } from 'lucide-react';

const ProgressCard: React.FC<{ 
  title: string; 
  percentage: number; 
  icon: React.ReactNode; 
  color: string;
  status: string;
}> = ({ title, percentage, icon, color, status }) => {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="glass rounded-[24px] p-5 border-white/10 flex items-center gap-4 transition-transform hover:scale-[1.02]">
      <div className="relative w-20 h-20 flex-shrink-0">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-slate-800"
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {icon}
        </div>
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-bold text-slate-200">{title}</h4>
          <span className="text-[10px] font-bold" style={{ color }}>{percentage}%</span>
        </div>
        <p className="text-xs text-slate-500 mb-2">{status}</p>
        <div className="flex gap-1">
          <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full transition-all duration-1000" style={{ width: `${percentage}%`, backgroundColor: color }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const MaintenanceHub: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
           <Info className="w-4 h-4 text-cyan-400" />
           <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Maintenance Hub</h3>
        </div>
        <button className="text-xs text-cyan-400 font-semibold hover:underline">View All</button>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        <ProgressCard 
          title="House Cleaning" 
          percentage={75} 
          icon={<Home className="w-6 h-6 text-slate-200" />}
          color="#2dd4bf"
          status="Next: Vacuuming Robot 2"
        />
        <ProgressCard 
          title="Laundry" 
          percentage={32} 
          icon={<Shirt className="w-6 h-6 text-slate-200" />}
          color="#818cf8"
          status="Drying phase in progress"
        />
      </div>
    </div>
  );
};

export default MaintenanceHub;
