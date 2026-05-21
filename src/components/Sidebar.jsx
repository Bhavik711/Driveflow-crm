import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Layers, 
  LineChart, 
  Activity, 
  Settings, 
  Car,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'leads', name: 'Leads', icon: Users },
    { id: 'pipeline', name: 'Lead Pipeline', icon: Layers },
    { id: 'analytics', name: 'Analytics', icon: LineChart },
    { id: 'activity', name: 'Team Activity', icon: Activity },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-30 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-3">
        <div className="h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Car className="h-6 w-6 text-white animate-pulse" />
        </div>
        <div>
          <span className="font-bold text-lg text-white block leading-none">DriveFlow</span>
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">CRM Dashboard</span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/15' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-5 w-5 transition-transform duration-200 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:scale-110 group-hover:text-slate-200'
                }`} />
                <span>{item.name}</span>
              </div>
              {isActive && (
                <ChevronRight className="h-4 w-4 text-white/70" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User Session Footer (Internal SaaS Employee Card) */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 p-2 bg-slate-800/40 rounded-xl">
          <div className="relative">
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-semibold text-sm border-2 border-slate-800">
              BM
            </div>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-slate-900"></span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-200 truncate leading-none mb-0.5">Bhavik Mehta</p>
            <p className="text-xs text-slate-500 truncate mb-0 leading-none">Dealership Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
