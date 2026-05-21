import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  Sparkles, 
  Clock, 
  Calendar,
  Plus
} from 'lucide-react';

export default function Navbar({ activeTab, globalSearch, setGlobalSearch, onAddLeadClick }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dealership Overview & Analytics';
      case 'leads': return 'Lead Management';
      case 'pipeline': return 'Sales Pipeline Kanban';
      case 'analytics': return 'Performance & Deep-Dive Analytics';
      case 'activity': return 'Team Activity Logs';
      case 'settings': return 'CRM System Settings';
      default: return 'DriveFlow CRM';
    }
  };

  const getFormattedDate = () => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return currentTime.toLocaleDateString('en-US', options);
  };

  const getFormattedTime = () => {
    return currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-white border-b border-slate-100 px-8 flex items-center justify-between z-20 select-none">
      {/* Title */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight leading-none mb-0">
          {getPageTitle()}
        </h1>
        {activeTab === 'dashboard' && (
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
            <Sparkles className="h-3 w-3 animate-spin" />
            <span>AI Insights Active</span>
          </div>
        )}
      </div>

      {/* Utilities */}
      <div className="flex items-center gap-6">
        {/* Global Live Search Bar */}
        {(activeTab === 'leads' || activeTab === 'pipeline') && (
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search leads, cars, status..."
              className="w-full pl-10 pr-4 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-700 font-medium placeholder-slate-400"
            />
          </div>
        )}

        {/* Dynamic Showroom Clock */}
        <div className="flex items-center gap-4 text-slate-500 text-xs border-r border-slate-100 pr-6 select-none font-semibold">
          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
            <Calendar className="h-3.5 w-3.5 text-indigo-500" />
            <span>{getFormattedDate()}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
            <Clock className="h-3.5 w-3.5 text-indigo-500" />
            <span>{getFormattedTime()}</span>
          </div>
        </div>

        {/* Top-right Controls */}
        <div className="flex items-center gap-3">
          {/* Quick Add Lead Button */}
          <button 
            onClick={onAddLeadClick}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Lead</span>
          </button>

          {/* Notification Button */}
          <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-rose-500 rounded-full border border-white"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
