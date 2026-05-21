import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Car, 
  BadgeIndianRupee, 
  Calendar, 
  Compass, 
  User, 
  FileText, 
  Send,
  MessageSquare,
  Sparkles,
  AlertTriangle,
  Clock,
  CheckCircle,
  HelpCircle,
  Plus
} from 'lucide-react';

export default function LeadDetails({ 
  leads, 
  selectedLeadId, 
  setSelectedLeadId, 
  onAddNote, 
  onLogAction 
}) {
  
  const [noteText, setNoteText] = useState('');
  const [followupText, setFollowupText] = useState('');
  
  // Find current selected lead, default to first lead if none active
  const currentLead = leads.find(l => l.id === selectedLeadId) || leads[0];

  if (!currentLead) {
    return (
      <div className="text-center py-20 text-slate-400 bg-white rounded-2xl border border-slate-100 shadow-xs select-none">
        No leads available. Please add a lead first.
      </div>
    );
  }

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    onAddNote(currentLead.id, noteText);
    setNoteText('');
  };

  const handleScheduleFollowup = (e) => {
    e.preventDefault();
    if (!followupText.trim()) return;

    onLogAction(
      currentLead.id, 
      'meeting', 
      'Follow-up Scheduled', 
      `Scheduled: "${followupText}"`
    );
    setFollowupText('');
    alert(`CRM Calendar: Registered new callback event: "${followupText}". logged to timeline.`);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Contacted': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Interested': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Follow-up Pending': return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'Converted': return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Lost': return 'bg-rose-50 text-rose-700 border-rose-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-150';
    }
  };

  // Mock Communication Triggers
  const handleCall = () => {
    onLogAction(currentLead.id, 'call', 'Outbound Call Completed', 'Talked with customer for 3 minutes regarding discount offers.');
    alert(`Initiating Web-RTC dialer to ${currentLead.name} (${currentLead.phone})... Call completed and logged.`);
  };

  const handleWhatsApp = () => {
    onLogAction(currentLead.id, 'message', 'WhatsApp Sent', 'Sent standard quotation sheet.');
    alert(`WhatsApp CRM Gateway: Dispatching message to ${currentLead.phone}... Action logged.`);
  };

  return (
    <div className="grid grid-cols-4 gap-6 select-none animate-fade-in">
      
      {/* PANE 1: Mini Leads Directory List */}
      <div className="col-span-1 bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col h-[650px]">
        <div className="mb-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">CRM Directory</h3>
          <p className="text-[10px] text-slate-500 font-medium">Quick switch customer records</p>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {leads.map((l) => {
            const isSelected = l.id === currentLead.id;
            return (
              <button
                key={l.id}
                onClick={() => setSelectedLeadId(l.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isSelected 
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-950 shadow-xs' 
                    : 'bg-slate-50/50 hover:bg-slate-50 border-slate-100 text-slate-700'
                }`}
              >
                <div className="flex justify-between items-start gap-1">
                  <span className="font-bold text-xs truncate leading-tight block">{l.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-black border uppercase ${
                    l.priority === 'High' ? 'bg-rose-50 text-rose-700 border-rose-100' : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    {l.priority}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2 text-[10px] text-slate-400">
                  <span className="truncate font-semibold">{l.interestedCar}</span>
                  <span className={`px-1.5 py-0.2 rounded font-bold border text-[9px] ${getStatusStyle(l.status)}`}>
                    {l.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CENTER PANE 2: Profile Details & Timeline history */}
      <div className="col-span-2 space-y-6">
        
        {/* Core Customer Profile Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs relative">
          
          {/* Status Indicators & Alerts at Top */}
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm">
                {currentLead.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-800 tracking-tight leading-none mb-1.5">{currentLead.name}</h2>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(currentLead.status)}`}>
                  {currentLead.status} Stage
                </span>
              </div>
            </div>

            {/* Quick Actions toolbar */}
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCall}
                className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call</span>
              </button>
              <button 
                onClick={handleWhatsApp}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Aging Alert Trigger */}
          {currentLead.noFollowUpDays >= 3 && (
            <div className="mb-6 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex gap-2.5 items-start text-xs">
              <AlertTriangle className="h-4.5 w-4.5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">No Follow-up in {currentLead.noFollowUpDays} Days!</strong>
                <p className="text-[11px] text-rose-600 mt-0.5">This high-priority client is currently stale. Send follow-up or schedule call instantly.</p>
              </div>
            </div>
          )}

          {/* Details Specifications Grid */}
          <div className="grid grid-cols-2 gap-y-5 gap-x-6 text-xs text-slate-700">
            
            <div className="flex gap-2.5 items-center">
              <Phone className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Phone Number</span>
                <span className="font-bold select-text">{currentLead.phone}</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-center">
              <Mail className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Email Address</span>
                <span className="font-bold select-text truncate max-w-[170px] block">{currentLead.email}</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-center">
              <MapPin className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Location / City</span>
                <span className="font-bold">{currentLead.city}</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-center">
              <Car className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Interested Car model</span>
                <span className="bg-slate-100 border border-slate-200 text-slate-700 px-2 py-0.2 rounded font-bold text-[10px]">
                  {currentLead.interestedCar}
                </span>
              </div>
            </div>

            <div className="flex gap-2.5 items-center">
              <BadgeIndianRupee className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Budget Allocation</span>
                <span className="font-black text-slate-800">{currentLead.budget}</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-center">
              <Calendar className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Buying Timeline</span>
                <span className="font-bold text-indigo-600">{currentLead.buyingTimeline}</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-center">
              <Compass className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Acquisition Source</span>
                <span className="font-bold text-slate-600">{currentLead.source}</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-center">
              <User className="h-4 w-4 text-slate-400" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1">Sales Executive</span>
                <span className="font-bold text-slate-800">{currentLead.assignedSalesperson}</span>
              </div>
            </div>

          </div>

        </div>

        {/* Customer Interaction Timeline History */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col h-[320px]">
          <div className="mb-4">
            <h3 className="text-xs font-bold text-slate-800 mb-0.5">Interaction History Timeline</h3>
            <p className="text-[10px] text-slate-400 font-medium">Automatic system trails and communication logs</p>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-xs select-none">
            {currentLead.timeline.map((item, idx) => (
              <div key={item.id || idx} className="flex gap-3 relative select-none">
                {/* Visual Line connector */}
                {idx !== currentLead.timeline.length - 1 && (
                  <span className="absolute left-3.5 top-7 bottom-0 w-0.5 bg-slate-100"></span>
                )}
                
                {/* Icon wrapper */}
                <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 border ${
                  item.type === 'call' ? 'bg-indigo-50 border-indigo-100 text-indigo-600' :
                  item.type === 'message' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' :
                  item.type === 'meeting' ? 'bg-amber-50 border-amber-100 text-amber-600' :
                  item.type === 'test-drive' ? 'bg-purple-50 border-purple-100 text-purple-600' :
                  'bg-slate-50 border-slate-250 text-slate-400'
                }`}>
                  {item.type === 'call' && <Phone className="h-3.5 w-3.5" />}
                  {item.type === 'message' && <MessageSquare className="h-3.5 w-3.5" />}
                  {item.type === 'meeting' && <Calendar className="h-3.5 w-3.5" />}
                  {item.type === 'test-drive' && <Car className="h-3.5 w-3.5" />}
                  {item.type !== 'call' && item.type !== 'message' && item.type !== 'meeting' && item.type !== 'test-drive' && <FileText className="h-3.5 w-3.5" />}
                </div>

                {/* Content info */}
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-1 leading-none mb-1">
                    <strong className="font-bold text-slate-800">{item.title}</strong>
                    <span className="text-[10px] text-slate-400 font-semibold">{item.timestamp}</span>
                  </div>
                  <p className="text-slate-500 leading-normal text-[11px]">{item.detail}</p>
                </div>
              </div>
            ))}

            {currentLead.timeline.length === 0 && (
              <p className="text-center text-slate-400 py-10 font-semibold">No logs available for this lead.</p>
            )}
          </div>
        </div>

      </div>

      {/* PANE 3: AI Lead score, note additions, schedule follow-ups */}
      <div className="col-span-1 space-y-6">
        
        {/* Card: AI Lead Score Module */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-slate-800">DriveFlow AI Engine</h3>
            <Sparkles className="h-4 w-4 text-indigo-500 animate-spin" />
          </div>

          {/* Radial score circle */}
          <div className="relative h-28 w-28 flex items-center justify-center">
            {/* SVG circle meter */}
            <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                stroke={currentLead.aiScore >= 80 ? "#10b981" : currentLead.aiScore >= 50 ? "#f59e0b" : "#f43f5e"} 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray={`${2 * Math.PI * 42}`}
                strokeDashoffset={`${2 * Math.PI * 42 * (1 - currentLead.aiScore / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-slate-800 leading-none">{currentLead.aiScore}%</span>
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1">Lead Score</span>
            </div>
          </div>

          {/* Conversion Probability Badges */}
          <div className="w-full mt-5 space-y-3">
            {currentLead.aiScore >= 80 ? (
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100 text-center font-bold text-[11px] flex items-center justify-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>High Conversion Probability</span>
              </div>
            ) : currentLead.aiScore >= 50 ? (
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-100 text-center font-bold text-[11px] flex items-center justify-center gap-1.5">
                <HelpCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>Moderate Conversion Chance</span>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-800 border border-rose-100 text-center font-bold text-[11px] flex items-center justify-center gap-1.5">
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                <span>Cold Conversion Probability</span>
              </div>
            )}

            {/* Suggested Next Action */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-xs text-slate-700">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1.5">Suggested Next Action</span>
              <p className="font-bold text-slate-800 leading-tight">
                {currentLead.status === 'New' && "Call customer within 30 mins to confirm vehicle details."}
                {currentLead.status === 'Contacted' && "Invite client for home-delivered test drive."}
                {currentLead.status === 'Interested' && "Prepare finalized quotation including exchange value."}
                {currentLead.status === 'Follow-up Pending' && "Contact client regarding bank finance eligibility schemes."}
                {currentLead.status === 'Converted' && "Cross-sell premium accessories and warranty sheets."}
                {currentLead.status === 'Lost' && "Schedule feedback survey or assign to cold campaigns."}
              </p>
            </div>
          </div>
        </div>

        {/* Notes Adding Panel */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-xs font-bold text-slate-800 mb-0.5">Quick Notes Section</h3>
            <p className="text-[10px] text-slate-400 font-medium">Add manual details to lead profile</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSaveNote} className="space-y-3 text-xs">
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Type client constraints, test drive notes..."
              rows="3"
              className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500 font-medium text-slate-700 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!noteText.trim()}
              className="w-full flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-xl text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Save Profile Note</span>
            </button>
          </form>

          {/* Mini Notes List */}
          <div className="mt-4 border-t border-slate-100 pt-4 space-y-2.5 max-h-[140px] overflow-y-auto">
            {currentLead.notes.map((n) => (
              <div key={n.id} className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs">
                <p className="text-slate-600 font-medium leading-relaxed mb-1">{n.text}</p>
                <div className="flex justify-between items-center text-[9px] text-slate-400 font-semibold uppercase tracking-wider">
                  <span>By {n.author}</span>
                  <span>{n.timestamp}</span>
                </div>
              </div>
            ))}
            {currentLead.notes.length === 0 && (
              <p className="text-center text-slate-400 text-[10px] py-4">No notes added yet.</p>
            )}
          </div>
        </div>

        {/* Schedule Follow-up Reminder */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <div className="mb-4">
            <h3 className="text-xs font-bold text-slate-800 mb-0.5">Upcoming Call Reminders</h3>
            <p className="text-[10px] text-slate-400 font-medium">Auto-generate and record follow-ups</p>
          </div>

          <form onSubmit={handleScheduleFollowup} className="space-y-3.5 text-xs select-none">
            <div className="relative">
              <input
                type="text"
                value={followupText}
                onChange={(e) => setFollowupText(e.target.value)}
                placeholder="e.g. Call at 5:00 PM for booking"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700 text-xs placeholder-slate-400"
              />
            </div>
            <button
              type="submit"
              disabled={!followupText.trim()}
              className="w-full flex items-center justify-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Schedule Callback</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
