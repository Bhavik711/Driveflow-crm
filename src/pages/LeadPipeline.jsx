import React from 'react';
import { 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Calendar,
  Sparkles,
  Zap,
  Copy,
  AlertTriangle,
  Clock,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { ACTIVITY_FEED } from '../data/dummyData';

const PIPELINE_COLUMNS = [
  { id: 'New', name: 'New Leads', color: 'border-blue-500 bg-blue-50/50 text-blue-700' },
  { id: 'Contacted', name: 'Contacted', color: 'border-amber-500 bg-amber-50/50 text-amber-700' },
  { id: 'Interested', name: 'Qualified', color: 'border-emerald-500 bg-emerald-50/50 text-emerald-700' },
  { id: 'Test Drive Scheduled', name: 'Test Drive', color: 'border-purple-500 bg-purple-50/50 text-purple-700' },
  { id: 'Negotiation', name: 'Negotiation', color: 'border-orange-500 bg-orange-50/50 text-orange-700' },
  { id: 'Converted', name: 'Converted', color: 'border-indigo-500 bg-indigo-50/50 text-indigo-700' },
  { id: 'Lost', name: 'Lost', color: 'border-rose-500 bg-rose-50/50 text-rose-700' },
];

export default function LeadPipeline({ 
  leads, 
  globalSearch, 
  onUpdateStatus, 
  onAddLeadClick, 
  onViewLeadDetails 
}) {

  // Shift Lead Left or Right
  const shiftLead = (leadId, currentStatus, direction) => {
    const currentIndex = PIPELINE_COLUMNS.findIndex(col => col.id === currentStatus);
    let newIndex = currentIndex;

    if (direction === 'left' && currentIndex > 0) {
      newIndex = currentIndex - 1;
    } else if (direction === 'right' && currentIndex < PIPELINE_COLUMNS.length - 1) {
      newIndex = currentIndex + 1;
    }

    if (newIndex !== currentIndex) {
      onUpdateStatus(leadId, PIPELINE_COLUMNS[newIndex].id);
    }
  };

  // Filter leads by search bar keyword
  const getFilteredLeadsForColumn = (status) => {
    return leads.filter(lead => {
      // Map 'Interested' to 'Qualified' if data status is 'Interested'
      const leadStatus = lead.status;
      const isMatch = leadStatus === status;

      const query = globalSearch.toLowerCase();
      const matchesSearch = 
        lead.name.toLowerCase().includes(query) ||
        lead.interestedCar.toLowerCase().includes(query) ||
        lead.assignedSalesperson.toLowerCase().includes(query);

      return isMatch && matchesSearch;
    });
  };

  const getPriorityBadgeStyle = (priority) => {
    switch (priority) {
      case 'High': return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'Medium': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-200';
    }
  };

  // Calculate Aging Metrics
  const staleLeadsCount = leads.filter(l => l.noFollowUpDays >= 3 && l.status !== 'Converted' && l.status !== 'Lost').length;
  
  // Check for simulated duplicate names or emails
  const duplicateEmails = leads.filter((lead, index, self) => 
    self.findIndex(t => t.email === lead.email) !== index
  );

  return (
    <div className="space-y-6 select-none animate-fade-in">
      
      {/* Filters Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Zap className="h-4.5 w-4.5 text-indigo-600 animate-pulse" />
          <span className="text-xs font-black text-slate-800 uppercase tracking-wider">Dynamic Kanban Sales Pipeline</span>
          <span className="text-[10px] text-slate-400 font-semibold px-2 py-0.5 bg-slate-50 rounded border border-slate-100">Click arrows to transfer stages</span>
        </div>
        <button
          onClick={onAddLeadClick}
          className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-colors shadow-xs"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>New Lead Card</span>
        </button>
      </div>

      {/* Main Core Kanban Grid Area */}
      <div className="grid grid-cols-4 gap-6 items-start">
        
        {/* Kanban Board (7 Columns scrollable container) */}
        <div className="col-span-3 bg-slate-100/50 p-4 rounded-2xl border border-slate-100/30 overflow-x-auto flex gap-4 max-h-[580px]">
          
          {PIPELINE_COLUMNS.map((col) => {
            const colLeads = getFilteredLeadsForColumn(col.id);
            return (
              <div 
                key={col.id} 
                className="w-56 shrink-0 bg-slate-50/60 p-3 rounded-xl flex flex-col max-h-[540px]"
              >
                
                {/* Column Title and Indicator */}
                <div className={`p-2.5 rounded-lg border-l-3 flex justify-between items-center ${col.color} mb-3.5`}>
                  <span className="font-extrabold text-[11px] uppercase tracking-wider">{col.name}</span>
                  <span className="h-5 w-5 bg-white/80 rounded-full flex items-center justify-center text-[10px] font-black shadow-xs">
                    {colLeads.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-0.5 min-h-[300px]">
                  {colLeads.map((lead) => (
                    <div 
                      key={lead.id}
                      className="bg-white p-3.5 rounded-xl border border-slate-150 shadow-xs hover:shadow-sm hover:border-slate-350 transition-all duration-200 group relative select-none"
                    >
                      {/* Priority Tag */}
                      <span className={`px-1.5 py-0.2 rounded font-extrabold text-[9px] border uppercase absolute top-3 right-3 ${getPriorityBadgeStyle(lead.priority)}`}>
                        {lead.priority}
                      </span>

                      {/* Card Details */}
                      <div>
                        <span 
                          onClick={() => onViewLeadDetails(lead.id)}
                          className="font-extrabold text-xs text-slate-800 group-hover:text-indigo-600 cursor-pointer block leading-tight max-w-[100px] truncate"
                        >
                          {lead.name}
                        </span>
                        <span className="text-[10px] text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-1.5 py-0.2 rounded font-bold mt-1.5 inline-block">
                          {lead.interestedCar}
                        </span>
                      </div>

                      {/* Meta information */}
                      <div className="mt-3.5 space-y-1.5 text-[10px] font-medium text-slate-400 border-t border-slate-50 pt-2.5">
                        <div className="flex items-center gap-1 text-slate-500 font-semibold truncate">
                          <User className="h-3 w-3 text-slate-400" />
                          <span>{lead.assignedSalesperson}</span>
                        </div>
                        <div className="flex items-center gap-1 truncate text-slate-400 text-[9px]">
                          <Clock className="h-3 w-3 text-slate-400" />
                          <span>{lead.lastContacted}</span>
                        </div>
                      </div>

                      {/* Card Drag & Slide simulated action controls */}
                      <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => shiftLead(lead.id, lead.status, 'left')}
                          className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-md cursor-pointer transition-colors"
                          title="Move stage left"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Move</span>
                        <button
                          onClick={() => shiftLead(lead.id, lead.status, 'right')}
                          className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-md cursor-pointer transition-colors"
                          title="Move stage right"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                    </div>
                  ))}

                  {colLeads.length === 0 && (
                    <div className="text-center py-10 text-[10px] text-slate-400 font-semibold border-2 border-dashed border-slate-200 rounded-xl">
                      Empty stage
                    </div>
                  )}
                </div>

              </div>
            );
          })}

        </div>

        {/* Automation Widgets & Activity feeds right panel */}
        <div className="col-span-1 space-y-6">
          
          {/* Card: Automation Control Widgets Panel */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-extrabold text-xs uppercase tracking-wider">
              <Sparkles className="h-4 w-4 text-indigo-500 animate-spin" />
              <span>CRM Automation Core</span>
            </div>

            {/* Widget 1: Auto Assignment */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5 items-start text-xs text-slate-700">
              <Zap className="h-4.5 w-4.5 text-indigo-600 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center leading-none">
                  <span className="font-bold text-slate-800">Auto Assignment</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                </div>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">Round-Robin distribution active. Leads auto routed to sales team.</p>
              </div>
            </div>

            {/* Widget 2: Duplicate Lead Detection */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5 items-start text-xs text-slate-700">
              <Copy className="h-4.5 w-4.5 text-indigo-600 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center leading-none">
                  <span className="font-bold text-slate-800">Duplicate Check</span>
                  <span className="text-[9px] px-1.5 bg-slate-200 rounded font-black text-slate-500">0 Dupes</span>
                </div>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">
                  {duplicateEmails.length > 0 
                    ? `Warning: Duplicate registration found for email!`
                    : "No duplicate customer registrations found."
                  }
                </p>
              </div>
            </div>

            {/* Widget 3: Smart Reminders */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5 items-start text-xs text-slate-700">
              <Clock className="h-4.5 w-4.5 text-indigo-600 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="font-bold text-slate-800 leading-none block">Smart Callback reminder</span>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">Call Amit Patel AX7 Diesel AWD today. ADAS negotiation pending.</p>
              </div>
            </div>

            {/* Widget 4: Lead Aging alert */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex gap-2.5 items-start text-xs text-slate-700">
              <AlertTriangle className="h-4.5 w-4.5 text-indigo-600 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center leading-none">
                  <span className="font-bold text-slate-800">Lead Aging Alert</span>
                  {staleLeadsCount > 0 && (
                    <span className="text-[9px] font-black bg-rose-50 text-rose-700 px-1.5 rounded border border-rose-100">
                      {staleLeadsCount} Stale
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">
                  {staleLeadsCount > 0 
                    ? `${staleLeadsCount} active prospects exceed 3 days without callbacks.`
                    : "Excellent speed to lead. No stale pipelines today."
                  }
                </p>
              </div>
            </div>

          </div>

          {/* Activity Feed Section */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs h-[250px] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-4 text-slate-800 font-extrabold text-xs uppercase tracking-wider leading-none">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <span>Showroom Activity Feed</span>
              </div>
              <div className="space-y-3.5 max-h-[170px] overflow-y-auto pr-1">
                {ACTIVITY_FEED.map((feed) => (
                  <div key={feed.id} className="text-[11px] leading-snug flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0"></span>
                    <p className="text-slate-600 font-semibold leading-relaxed">
                      <strong className="text-slate-800 font-extrabold">{feed.salesperson}</strong> {feed.action} <span className="text-indigo-600 font-bold">{feed.target}</span> <span className="text-[9px] text-slate-400 font-medium block mt-0.5">{feed.time}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
