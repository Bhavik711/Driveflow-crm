import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import LeadListing from './pages/LeadListing';
import LeadDetails from './pages/LeadDetails';
import LeadPipeline from './pages/LeadPipeline';

import { 
  INITIAL_LEADS, 
  SALESPEOPLE, 
  CARS_CATALOG, 
  SOURCES,
  ACTIVITY_FEED
} from './data/dummyData';

import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Sliders, 
  Sparkles, 
  TrendingUp, 
  IndianRupee, 
  HelpCircle,
  Briefcase,
  Clock,
  ThumbsUp,
  X
} from 'lucide-react';

export default function App() {
  
  // ----------------------------------------------------
  // Global Shared States (Propagates instantly to all screens)
  // ----------------------------------------------------
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLeadId, setSelectedLeadId] = useState('lead-1');
  const [globalSearch, setGlobalSearch] = useState('');
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);

  // ----------------------------------------------------
  // Add Lead Form State
  // ----------------------------------------------------
  const [newLeadForm, setNewLeadForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    interestedCar: CARS_CATALOG[0],
    budget: '₹15,00,000',
    buyingTimeline: 'Immediate',
    source: SOURCES[0],
    assignedSalesperson: SALESPEOPLE[0],
    priority: 'Medium'
  });

  // ----------------------------------------------------
  // Interactive State Handlers
  // ----------------------------------------------------
  
  // 1. Add a new lead card
  const handleAddLeadSubmit = (e) => {
    e.preventDefault();
    if (!newLeadForm.name.trim() || !newLeadForm.phone.trim()) return;

    const newLead = {
      id: `lead-${Date.now()}`,
      name: newLeadForm.name,
      phone: newLeadForm.phone,
      email: newLeadForm.email || `${newLeadForm.name.toLowerCase().replace(/ /g, '.')}@gmail.com`,
      city: newLeadForm.city || 'Delhi NCR',
      interestedCar: newLeadForm.interestedCar,
      budget: newLeadForm.budget,
      buyingTimeline: newLeadForm.buyingTimeline,
      source: newLeadForm.source,
      assignedSalesperson: newLeadForm.assignedSalesperson,
      status: 'New',
      priority: newLeadForm.priority,
      lastContacted: new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) + " (Today)",
      aiScore: Math.floor(Math.random() * (95 - 45 + 1)) + 45, // AI lead score estimate
      noFollowUpDays: 0,
      notes: [
        { id: `note-${Date.now()}-1`, text: `Lead manually added to CRM. Set salesperson to ${newLeadForm.assignedSalesperson}.`, author: 'System Manager', timestamp: 'Just now' }
      ],
      timeline: [
        { id: `t-${Date.now()}-1`, type: 'system', title: 'Lead Registered', detail: `Lead created by system. Salesperson assigned.`, timestamp: 'Just now' }
      ]
    };

    setLeads([newLead, ...leads]);
    setShowAddLeadModal(false);
    
    // Reset Form
    setNewLeadForm({
      name: '',
      phone: '',
      email: '',
      city: '',
      interestedCar: CARS_CATALOG[0],
      budget: '₹15,00,000',
      buyingTimeline: 'Immediate',
      source: SOURCES[0],
      assignedSalesperson: SALESPEOPLE[0],
      priority: 'Medium'
    });

    // Jump to leads tab to review
    setActiveTab('leads');
    setSelectedLeadId(newLead.id);
  };

  // 2. Dynamic Status updates (logs chronological events in timelines)
  const handleUpdateStatus = (leadId, newStatus) => {
    setLeads(prevLeads => 
      prevLeads.map(l => {
        if (l.id === leadId) {
          const timestamp = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + " (Today)";
          return {
            ...l,
            status: newStatus,
            lastContacted: timestamp,
            timeline: [
              {
                id: `t-update-${Date.now()}`,
                type: 'system',
                title: 'Stage Modified',
                detail: `Lead moved to "${newStatus}" pipeline.`,
                timestamp
              },
              ...l.timeline
            ]
          };
        }
        return l;
      })
    );
  };

  // 3. Dynamic Manual Note adding
  const handleAddNote = (leadId, noteText) => {
    setLeads(prevLeads => 
      prevLeads.map(l => {
        if (l.id === leadId) {
          const timestamp = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + " (Today)";
          return {
            ...l,
            lastContacted: timestamp,
            notes: [
              {
                id: `note-${Date.now()}`,
                text: noteText,
                author: 'Bhavik Mehta',
                timestamp
              },
              ...l.notes
            ],
            timeline: [
              {
                id: `t-note-${Date.now()}`,
                type: 'note',
                title: 'Note Logged',
                detail: noteText,
                timestamp
              },
              ...l.timeline
            ]
          };
        }
        return l;
      })
    );
  };

  // 4. Manual communication action tracking
  const handleLogAction = (leadId, type, title, detail) => {
    setLeads(prevLeads => 
      prevLeads.map(l => {
        if (l.id === leadId) {
          const timestamp = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + " (Today)";
          return {
            ...l,
            lastContacted: timestamp,
            timeline: [
              {
                id: `t-act-${Date.now()}`,
                type,
                title,
                detail,
                timestamp
              },
              ...l.timeline
            ]
          };
        }
        return l;
      })
    );
  };

  // Jump helper to Details tab
  const handleViewLeadDetails = (leadId) => {
    setSelectedLeadId(leadId);
    setActiveTab('leads'); // Jump to Leads which displays listing or toggle to details!
    // To provide a cleaner UX, let's load details inside a tab split or focus details.
    // In our implementation, since Details is page 2, let's jump to the details tab!
    // Wait, in sidebar we have "Leads". We can toggle listings vs details right on the leads tab!
    // Or we can define activeTab = 'details' specifically! Let's do that!
    setActiveTab('details');
  };

  // ----------------------------------------------------
  // Dynamic Page Renderer
  // ----------------------------------------------------
  const renderActiveScreen = () => {
    switch (activeTab) {
      
      case 'dashboard':
        return (
          <Dashboard 
            leads={leads} 
            onNavigateToLeads={() => setActiveTab('leads')}
          />
        );

      case 'leads':
        return (
          <LeadListing 
            leads={leads}
            globalSearch={globalSearch}
            onAddLead={() => setShowAddLeadModal(true)}
            onUpdateStatus={handleUpdateStatus}
            onLogAction={handleLogAction}
            onViewLeadDetails={handleViewLeadDetails}
          />
        );

      case 'details':
        return (
          <LeadDetails 
            leads={leads}
            selectedLeadId={selectedLeadId}
            setSelectedLeadId={setSelectedLeadId}
            onAddNote={handleAddNote}
            onLogAction={handleLogAction}
          />
        );

      case 'pipeline':
        return (
          <LeadPipeline 
            leads={leads}
            globalSearch={globalSearch}
            onUpdateStatus={handleUpdateStatus}
            onAddLeadClick={() => setShowAddLeadModal(true)}
            onViewLeadDetails={handleViewLeadDetails}
          />
        );

      case 'analytics':
        // Gorgeous Deep-dive Analytics View with an interactive Revenue Estimator slider!
        return <AnalyticsDeepDive leads={leads} />;

      case 'activity':
        // Gorgeous Team activity viewport
        return <TeamActivity leads={leads} />;

      case 'settings':
        // Gorgeous System settings panel
        return <SettingsPanel />;

      default:
        return <Dashboard leads={leads} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex select-none text-slate-700">
      
      {/* 1. Fixed Left Sidebar */}
      <Sidebar activeTab={activeTab === 'details' ? 'leads' : activeTab} setActiveTab={setActiveTab} />

      {/* Main Layout Area */}
      <div className="flex-1 pl-64 flex flex-col min-w-0">
        
        {/* 2. Fixed Top Navbar */}
        <Navbar 
          activeTab={activeTab} 
          globalSearch={globalSearch} 
          setGlobalSearch={setGlobalSearch} 
          onAddLeadClick={() => setShowAddLeadModal(true)} 
        />

        {/* 3. Central Main Content Area */}
        <main className="flex-1 mt-16 p-8 overflow-y-auto">
          {renderActiveScreen()}
        </main>
      </div>

      {/* 4. MODAL OVERLAY: Add Lead Form (Beautiful Glassmorphism SaaS Modal) */}
      {showAddLeadModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 select-none animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-xl max-w-2xl w-full mx-4 overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Add Client Lead Record</h3>
              </div>
              <button 
                onClick={() => setShowAddLeadModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleAddLeadSubmit}>
              <div className="p-6 grid grid-cols-2 gap-5 text-xs text-slate-700 font-semibold select-none">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Customer Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Gupta"
                    value={newLeadForm.name}
                    onChange={(e) => setNewLeadForm({...newLeadForm, name: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 94444 55555"
                    value={newLeadForm.phone}
                    onChange={(e) => setNewLeadForm({...newLeadForm, phone: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. rajesh@gmail.com"
                    value={newLeadForm.email}
                    onChange={(e) => setNewLeadForm({...newLeadForm, email: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800"
                  />
                </div>

                {/* City */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">City Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru"
                    value={newLeadForm.city}
                    onChange={(e) => setNewLeadForm({...newLeadForm, city: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800"
                  />
                </div>

                {/* Car */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Interested Vehicle</label>
                  <select
                    value={newLeadForm.interestedCar}
                    onChange={(e) => setNewLeadForm({...newLeadForm, interestedCar: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-850 cursor-pointer"
                  >
                    {CARS_CATALOG.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* Budget */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Budget Limit</label>
                  <input
                    type="text"
                    placeholder="e.g. ₹20,00,000"
                    value={newLeadForm.budget}
                    onChange={(e) => setNewLeadForm({...newLeadForm, budget: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800"
                  />
                </div>

                {/* Buying Timeline */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Buying Timeline</label>
                  <select
                    value={newLeadForm.buyingTimeline}
                    onChange={(e) => setNewLeadForm({...newLeadForm, buyingTimeline: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800 cursor-pointer"
                  >
                    <option value="Immediate">Immediate</option>
                    <option value="Within 2 weeks">Within 2 weeks</option>
                    <option value="Within 1 month">Within 1 month</option>
                    <option value="Within 3 months">Within 3 months</option>
                  </select>
                </div>

                {/* Source */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ad Campaign Source</label>
                  <select
                    value={newLeadForm.source}
                    onChange={(e) => setNewLeadForm({...newLeadForm, source: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800 cursor-pointer"
                  >
                    {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Priority */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Priority Classification</label>
                  <select
                    value={newLeadForm.priority}
                    onChange={(e) => setNewLeadForm({...newLeadForm, priority: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800 cursor-pointer"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                {/* Salesperson */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Assign Sales Executive</label>
                  <select
                    value={newLeadForm.assignedSalesperson}
                    onChange={(e) => setNewLeadForm({...newLeadForm, assignedSalesperson: e.target.value})}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800 cursor-pointer"
                  >
                    {SALESPEOPLE.map(sp => <option key={sp} value={sp}>{sp}</option>)}
                  </select>
                </div>

              </div>

              {/* Modal Footer Buttons */}
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl font-bold cursor-pointer transition-colors text-xs text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer transition-colors text-xs shadow-sm hover:shadow"
                >
                  Save Lead Record
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// ----------------------------------------------------
// Auxiliary Components (Internal Views to fulfill requests)
// ----------------------------------------------------

// VIEW 1: Analytics Deep-Dive Page with interactive calculator
function AnalyticsDeepDive({ leads }) {
  const [dealValue, setDealValue] = useState(2000000); // Default ₹20 Lakhs
  const [projClosingRate, setProjClosingRate] = useState(30); // Default 30%

  const total = leads.length;
  const converted = leads.filter(l => l.status === 'Converted').length;
  const interested = leads.filter(l => l.status === 'Interested').length;

  const currentRevenue = leads
    .filter(l => l.status === 'Converted')
    .reduce((sum, l) => {
      const b = parseInt(l.budget.replace(/[^0-9]/g, '')) || 0;
      return sum + b;
    }, 0);

  // Live calculation: Projected Revenue = (Interested leads count * Deal value * Closing probability) + current revenue
  const projectedRevenue = currentRevenue + (interested * dealValue * (projClosingRate / 100));

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="space-y-6 select-none animate-fade-in">
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
        <h2 className="text-base font-bold text-slate-800 mb-1">Dealership Analytics Deep-Dive</h2>
        <p className="text-xs text-slate-400 font-medium">Evaluate dealership conversion funnels, close times, and execute revenue forecasting simulations.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        
        {/* Interactive ROI Estimator */}
        <div className="col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Dealership Revenue Forecast Calculator</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Simulate forecast revenue based on active interested prospects</p>
              </div>
              <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" />
            </div>

            <div className="space-y-6 my-6 text-xs font-semibold">
              {/* Slider 1 */}
              <div className="space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Assumed Average Car Price</span>
                  <span className="text-indigo-600 font-black">{formatCurrency(dealValue)}</span>
                </div>
                <input
                  type="range"
                  min="800000"
                  max="4500000"
                  step="50000"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              {/* Slider 2 */}
              <div className="space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Target Conversion Rate (Qualified prospects)</span>
                  <span className="text-indigo-600 font-black">{projClosingRate}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="90"
                  step="5"
                  value={projClosingRate}
                  onChange={(e) => setProjClosingRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>
          </div>

          <div className="bg-indigo-50/50 p-4.5 rounded-xl border border-indigo-100/50 flex justify-between items-center text-xs">
            <div>
              <span className="text-[10px] text-indigo-500 block uppercase font-bold tracking-wider">Live Projected Showroom Pipeline</span>
              <strong className="text-2xl font-black text-slate-800 mt-1 block">{formatCurrency(projectedRevenue)}</strong>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-semibold">Active Qualified Prospects</span>
              <strong className="text-sm font-bold text-slate-700 mt-1.5 block">{interested} buyers</strong>
            </div>
          </div>
        </div>

        {/* Dynamic ROI Metrics */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-4">Pipeline Quality Index</h3>
            
            <div className="space-y-5 my-2">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1.5">Lead Conversion Index</span>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-slate-800">{((converted/total)*100).toFixed(0)}%</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> Optimum
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1.5">Average Close Cycle</span>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-slate-800">11.4 Days</span>
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Industry: 18 days</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] text-slate-400 block font-semibold leading-none mb-1.5">Lead Response Time</span>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-slate-800">2.5 Minutes</span>
                  <span className="text-[9px] text-emerald-600 font-bold">94% within Target</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// VIEW 2: Team Activity and Associate scoreboard
function TeamActivity({ leads }) {
  const associates = [
    { name: "Vikram Malhotra", role: "Senior Sales Associate", activeCount: leads.filter(l => l.assignedSalesperson === "Vikram Malhotra" && l.status !== "Lost" && l.status !== "Converted").length, closedCount: leads.filter(l => l.assignedSalesperson === "Vikram Malhotra" && l.status === "Converted").length, speed: "2.1 min" },
    { name: "Anjali Sen", role: "Digital Sales Lead", activeCount: leads.filter(l => l.assignedSalesperson === "Anjali Sen" && l.status !== "Lost" && l.status !== "Converted").length, closedCount: leads.filter(l => l.assignedSalesperson === "Anjali Sen" && l.status === "Converted").length, speed: "3.5 min" },
    { name: "Rohan Das", role: "Customer Advisor", activeCount: leads.filter(l => l.assignedSalesperson === "Rohan Das" && l.status !== "Lost" && l.status !== "Converted").length, closedCount: leads.filter(l => l.assignedSalesperson === "Rohan Das" && l.status === "Converted").length, speed: "1.8 min" }
  ];

  return (
    <div className="space-y-6 select-none animate-fade-in">
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
        <h2 className="text-base font-bold text-slate-800 mb-1">Executive Team Activity & Performance</h2>
        <p className="text-xs text-slate-400 font-medium">Monitor employee lead close ratios, average callback response speeds, and active rosters.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {associates.map((member) => (
          <div key={member.name} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                {member.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div>
                <h3 className="text-xs font-black text-slate-800 leading-none">{member.name}</h3>
                <span className="text-[10px] text-slate-400 font-semibold mt-1 block">{member.role}</span>
              </div>
            </div>

            <div className="my-5 grid grid-cols-3 gap-1 border-t border-b border-slate-50 py-3.5 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Active Leads</span>
                <strong className="text-slate-800 text-base font-black mt-1 block">{member.activeCount}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Converted</span>
                <strong className="text-emerald-600 text-base font-black mt-1 block">{member.closedCount}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Response Speed</span>
                <strong className="text-slate-800 text-sm font-bold mt-1.5 block">{member.speed}</strong>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-emerald-500 animate-spin" /> Live Online
              </span>
              <span className="text-indigo-600 font-black">94% SLA Compliant</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// VIEW 3: CRM System Settings Page
function SettingsPanel() {
  const [autoAssign, setAutoAssign] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [aiAnalysis, setAiAnalysis] = useState(true);
  const [showroomName, setShowroomName] = useState("HSR Motors Showroom - Delhi NCR");

  return (
    <div className="space-y-6 select-none animate-fade-in">
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
        <h2 className="text-base font-bold text-slate-800 mb-1">CRM System Settings</h2>
        <p className="text-xs text-slate-400 font-medium">Configure dealership automation, duplicate thresholds, notification targets, and active rosters.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        
        {/* Core system configurations */}
        <div className="col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100 text-slate-800">
            <Sliders className="h-4.5 w-4.5 text-indigo-500" />
            <h3 className="text-xs font-black uppercase tracking-wider">CRM System Configurations</h3>
          </div>

          <div className="space-y-5 text-xs font-semibold text-slate-700">
            
            {/* Showroom Name Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Registered Dealership / Showroom Name</label>
              <input
                type="text"
                value={showroomName}
                onChange={(e) => setShowroomName(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-800 text-xs w-full"
              />
            </div>

            {/* Config Toggles */}
            <div className="flex justify-between items-center py-2.5 border-b border-slate-50 select-none">
              <div>
                <span className="font-bold text-slate-800 block mb-0.5">Round-Robin Auto-Assignment Algorithm</span>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">Distribute incoming digital enquiries equally across available roster salespersons.</p>
              </div>
              <input 
                type="checkbox" 
                checked={autoAssign} 
                onChange={() => setAutoAssign(!autoAssign)}
                className="h-5 w-10 bg-slate-100 checked:bg-indigo-600 border border-slate-200 rounded-full appearance-none cursor-pointer relative before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all checked:before:translate-x-5 shadow-inner"
              />
            </div>

            <div className="flex justify-between items-center py-2.5 border-b border-slate-50 select-none">
              <div>
                <span className="font-bold text-slate-800 block mb-0.5">Auto Duplicate Registration Block</span>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">Cross-check email and phone numbers in real-time to alert duplicate entries.</p>
              </div>
              <input 
                type="checkbox" 
                checked={notifications} 
                onChange={() => setNotifications(!notifications)}
                className="h-5 w-10 bg-slate-100 checked:bg-indigo-600 border border-slate-200 rounded-full appearance-none cursor-pointer relative before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all checked:before:translate-x-5 shadow-inner"
              />
            </div>

            <div className="flex justify-between items-center py-2.5 select-none">
              <div>
                <span className="font-bold text-slate-800 block mb-0.5">DriveFlow AI Score Calculations</span>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">Enable scoring models to assess buying probability ratios based on history and budget.</p>
              </div>
              <input 
                type="checkbox" 
                checked={aiAnalysis} 
                onChange={() => setAiAnalysis(!aiAnalysis)}
                className="h-5 w-10 bg-slate-100 checked:bg-indigo-600 border border-slate-200 rounded-full appearance-none cursor-pointer relative before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all checked:before:translate-x-5 shadow-inner"
              />
            </div>

          </div>
        </div>

        {/* Security & Support info */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-800">
              <Shield className="h-4.5 w-4.5 text-indigo-500" />
              <h3 className="text-xs font-black uppercase tracking-wider">Enterprise Security</h3>
            </div>

            <div className="space-y-3.5 text-xs leading-normal">
              <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50 text-[11px] text-indigo-950 font-bold">
                <span>Database Sync Active</span>
                <p className="text-[10px] text-indigo-500 font-semibold mt-0.5">Last encrypted backup: 3 mins ago to HSR Server Cluster Delhi.</p>
              </div>

              <div className="text-[10px] font-semibold text-slate-400 bg-slate-50 p-2.5 rounded-xl border border-slate-150 space-y-1">
                <span className="text-slate-500 font-bold block">License Details</span>
                <span>Tier: Unlimited Dealership Enterprise License</span>
                <span className="block mt-0.5">Expiration: May 2029 (Auto Renewing)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
