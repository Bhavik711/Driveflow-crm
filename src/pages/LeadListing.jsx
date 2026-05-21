import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  SlidersHorizontal, 
  Phone, 
  MessageSquare, 
  Eye, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  X,
  AlertCircle
} from 'lucide-react';
import { SALESPEOPLE, CARS_CATALOG, SOURCES } from '../data/dummyData';

export default function LeadListing({ 
  leads, 
  globalSearch, 
  onAddLead, 
  onUpdateStatus, 
  onLogAction, 
  onViewLeadDetails 
}) {
  
  // Local Filters
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  
  // Local Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filtered Leads
  const filteredLeads = leads.filter(lead => {
    // Keyword match (name, car, phone, salesperson, source)
    const query = globalSearch.toLowerCase();
    const matchesKeyword = 
      lead.name.toLowerCase().includes(query) ||
      lead.interestedCar.toLowerCase().includes(query) ||
      lead.phone.includes(query) ||
      lead.assignedSalesperson.toLowerCase().includes(query) ||
      lead.source.toLowerCase().includes(query) ||
      lead.status.toLowerCase().includes(query);

    // Dropdown filters
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    const matchesSource = sourceFilter === 'All' || lead.source === sourceFilter;
    const matchesPriority = priorityFilter === 'All' || lead.priority === priorityFilter;

    return matchesKeyword && matchesStatus && matchesSource && matchesPriority;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'New':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Contacted':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Interested':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Follow-up Pending':
        return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'Converted':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Lost':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Low':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  // Mock Toast Actions
  const handleCallAction = (lead) => {
    onLogAction(lead.id, 'call', 'Outbound Call Initiated', `Dialed ${lead.phone} via CRM deskphone.`);
    alert(`CRM Phone System: Dialing ${lead.name} (${lead.phone})... Call automatically logged into history.`);
  };

  const handleMessageAction = (lead) => {
    onLogAction(lead.id, 'message', 'WhatsApp Notification Sent', `Sent test-drive follow-up invitation to ${lead.phone}.`);
    alert(`CRM Messenger: Opened WhatsApp draft for ${lead.name}... Action logged.`);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      
      {/* Filtering Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 flex-1 flex-wrap">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider pr-2 border-r border-slate-100">
            <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
            <span>Filters</span>
          </div>

          {/* Status Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Lead Status</label>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-semibold text-slate-700 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="New">New (Blue)</option>
              <option value="Contacted">Contacted (Yellow)</option>
              <option value="Interested">Interested (Green)</option>
              <option value="Follow-up Pending">Follow-up Pending (Orange)</option>
              <option value="Converted">Converted (Purple)</option>
              <option value="Lost">Lost (Red)</option>
            </select>
          </div>

          {/* Source Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Lead Channel Source</label>
            <select
              value={sourceFilter}
              onChange={(e) => { setSourceFilter(e.target.value); setCurrentPage(1); }}
              className="bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-semibold text-slate-700 cursor-pointer"
            >
              <option value="All">All Sources</option>
              {SOURCES.map(src => <option key={src} value={src}>{src}</option>)}
            </select>
          </div>

          {/* Priority Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Priority Rating</label>
            <select
              value={priorityFilter}
              onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }}
              className="bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-semibold text-slate-700 cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Reset Button */}
          {(statusFilter !== 'All' || sourceFilter !== 'All' || priorityFilter !== 'All') && (
            <button
              onClick={() => { setStatusFilter('All'); setSourceFilter('All'); setPriorityFilter('All'); setCurrentPage(1); }}
              className="mt-4 text-xs font-semibold text-rose-500 hover:text-rose-700 border border-rose-200 bg-rose-50 px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Counter Summary */}
        <div className="text-right">
          <span className="text-xs text-slate-400 font-semibold">Showing </span>
          <span className="text-sm font-black text-slate-700">{filteredLeads.length}</span>
          <span className="text-xs text-slate-400 font-semibold"> of </span>
          <span className="text-sm font-black text-slate-700">{leads.length}</span>
          <span className="text-xs text-slate-400 font-semibold"> registered leads</span>
        </div>
      </div>

      {/* CRM Main Table Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto max-h-[500px]">
          <table className="w-full text-left border-collapse table-fixed min-w-[1000px]">
            
            {/* Sticky Table Header */}
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-100 z-10 select-none">
              <tr className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                <th className="w-48 px-6 py-4">Lead Name</th>
                <th className="w-36 px-4 py-4">Phone Number</th>
                <th className="w-40 px-4 py-4">Interested Car</th>
                <th className="w-36 px-4 py-4">Lead Source</th>
                <th className="w-44 px-4 py-4">Salesperson</th>
                <th className="w-44 px-4 py-4">Status Stage</th>
                <th className="w-28 px-4 py-4">Priority</th>
                <th className="w-44 px-4 py-4">Last Contacted</th>
                <th className="w-48 px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
              {paginatedLeads.map((lead) => {
                const isHighPriority = lead.priority === 'High';
                return (
                  <tr 
                    key={lead.id} 
                    className={`hover:bg-slate-50/70 transition-colors group ${
                      isHighPriority ? 'bg-rose-50/20' : ''
                    }`}
                  >
                    
                    {/* Name */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {isHighPriority && (
                          <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" title="High Priority Buyer" />
                        )}
                        <div>
                          <span 
                            onClick={() => onViewLeadDetails(lead.id)}
                            className="font-bold text-slate-800 hover:text-indigo-600 transition-colors cursor-pointer block truncate"
                          >
                            {lead.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold">{lead.email}</span>
                        </div>
                      </div>
                    </td>

                    {/* Phone */}
                    <td className="px-4 py-4 truncate select-text">{lead.phone}</td>

                    {/* Interested Car */}
                    <td className="px-4 py-4">
                      <span className="bg-slate-100 border border-slate-200 text-slate-700 px-2.5 py-0.5 rounded-md font-semibold text-[11px]">
                        {lead.interestedCar}
                      </span>
                    </td>

                    {/* Source */}
                    <td className="px-4 py-4 text-slate-500 font-semibold truncate">{lead.source}</td>

                    {/* Salesperson */}
                    <td className="px-4 py-4 truncate text-slate-600 font-semibold">{lead.assignedSalesperson}</td>

                    {/* Status Dropdown Indicator */}
                    <td className="px-4 py-4">
                      <div className="relative inline-block w-full">
                        <select
                          value={lead.status}
                          onChange={(e) => onUpdateStatus(lead.id, e.target.value)}
                          className={`w-full px-2.5 py-1 rounded-md border text-[11px] font-bold cursor-pointer focus:outline-none ${getStatusBadge(lead.status)}`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Interested">Interested</option>
                          <option value="Follow-up Pending">Follow-up Pending</option>
                          <option value="Converted">Converted</option>
                          <option value="Lost">Lost</option>
                        </select>
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="px-4 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getPriorityBadge(lead.priority)}`}>
                        {lead.priority}
                      </span>
                    </td>

                    {/* Last Contacted */}
                    <td className="px-4 py-4 text-slate-500 font-semibold truncate">{lead.lastContacted}</td>

                    {/* Actions Panel */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-1.5">
                        
                        {/* Call */}
                        <button
                          onClick={() => handleCallAction(lead)}
                          title="Dial Customer"
                          className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <Phone className="h-4 w-4" />
                        </button>

                        {/* WhatsApp */}
                        <button
                          onClick={() => handleMessageAction(lead)}
                          title="Message WhatsApp"
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </button>

                        {/* View Details */}
                        <button
                          onClick={() => onViewLeadDetails(lead.id)}
                          title="Open Full Profile"
                          className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold text-slate-600 hover:text-white bg-slate-50 hover:bg-slate-800 border border-slate-200 hover:border-slate-800 rounded-lg transition-all cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Profile</span>
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}

              {paginatedLeads.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center py-12 text-slate-400 font-semibold">
                    No leads found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Dynamic Pagination Bar */}
        {totalPages > 1 && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">
              Showing page <strong className="text-slate-600">{currentPage}</strong> of <strong className="text-slate-600">{totalPages}</strong>
            </span>
            <div className="flex items-center gap-2 select-none">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                className="p-1.5 border border-slate-200 rounded-lg bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                className="p-1.5 border border-slate-200 rounded-lg bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
