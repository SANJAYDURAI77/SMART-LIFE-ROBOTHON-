
import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Settings, 
  LogOut, 
  Search,
  LayoutGrid,
  Zap,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import AITaskExecutor from './AITaskExecutor';
import MaintenanceHub from './MaintenanceHub';
import AIChefAssistant from './AIChefAssistant';
import DailyRoutineTracker from './DailyRoutineTracker';
import ClimateAIAgent from './ClimateAIAgent';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="pb-20 md:pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="py-8 flex items-center justify-between sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
            <Zap className="text-cyan-400 w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">SmartLife <span className="text-cyan-400">OS</span></h1>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 mr-4">
             <Search className="w-4 h-4 text-slate-500" />
             <input type="text" placeholder="Search commands..." className="bg-transparent text-sm focus:outline-none w-40" />
          </div>
          <button className="p-2 rounded-xl glass hover:bg-slate-800 transition-colors">
            <Bell className="w-5 h-5 text-slate-400" />
          </button>
          <button className="p-2 rounded-xl glass hover:bg-slate-800 transition-colors">
            <Settings className="w-5 h-5 text-slate-400" />
          </button>
          <button 
            onClick={onLogout}
            className="p-2 rounded-xl glass hover:bg-red-500/20 border-red-500/20 transition-colors"
          >
            <LogOut className="w-5 h-5 text-red-400" />
          </button>
        </div>
      </header>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Row 1 */}
        <div className="lg:col-span-1 space-y-6">
          <ClimateAIAgent />
          <AITaskExecutor onTaskScheduled={() => triggerToast("Task successfully scheduled with AI Agent.")} />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MaintenanceHub />
            <DailyRoutineTracker />
          </div>
          <AIChefAssistant />
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-[100] transition-all animate-bounce">
          <div className="flex items-center gap-3 glass border-teal-500/30 px-6 py-3 rounded-full shadow-2xl shadow-teal-500/20">
            <CheckCircle2 className="w-5 h-5 text-teal-400" />
            <span className="text-sm font-medium text-slate-200">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Mobile Nav */}
      <nav className="fixed bottom-6 left-6 right-6 md:hidden glass rounded-[24px] px-8 py-4 flex justify-between items-center z-50">
        <button className="text-cyan-400"><LayoutGrid className="w-6 h-6" /></button>
        <button className="text-slate-500"><Zap className="w-6 h-6" /></button>
        <button className="bg-cyan-500 text-white p-3 rounded-2xl -mt-12 shadow-lg shadow-cyan-900/40">
           <Zap className="w-6 h-6" />
        </button>
        <button className="text-slate-500"><Bell className="w-6 h-6" /></button>
        <button className="text-slate-500"><Settings className="w-6 h-6" /></button>
      </nav>
    </div>
  );
};

export default Dashboard;
