import React from 'react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip as ChartTooltip, 
  Legend, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  BarChart, 
  Bar,
  AreaChart,
  Area
} from 'recharts';
import { 
  Users, 
  Award, 
  TrendingUp, 
  Clock, 
  BadgeIndianRupee,
  Lightbulb, 
  ArrowUpRight,
  TrendingDown,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

const COLORS = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#f43f5e'];

export default function Dashboard({ leads, onNavigateToLeads }) {
  
  // ----------------------------------------------------
  // Dynamic Math Calculations from Current Leads State
  // ----------------------------------------------------
  const totalLeads = leads.length;
  const convertedLeads = leads.filter(l => l.status === 'Converted').length;
  const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : 0;
  
  // Pending follow ups: Follow-up Pending status OR leads with aging alerts (>3 days)
  const pendingFollowups = leads.filter(l => l.status === 'Follow-up Pending' || l.noFollowUpDays > 3).length;
  
  // Dynamic Revenue: Sum of budgets of converted leads
  const monthlyRevenue = leads
    .filter(l => l.status === 'Converted')
    .reduce((sum, l) => {
      const budgetNum = parseInt(l.budget.replace(/[^0-9]/g, '')) || 0;
      return sum + budgetNum;
    }, 0);

  // Format currency for display
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // 1. Leads by Source (Pie Chart)
  const sourceCounts = leads.reduce((acc, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
  }, {});
  
  const pieData = Object.keys(sourceCounts).map(source => ({
    name: source,
    value: sourceCounts[source]
  }));

  // 2. Monthly Trend Data (Mocked but elegant trend line over last 5 months)
  const trendData = [
    { month: 'Jan', Leads: 18, Converted: 2 },
    { month: 'Feb', Leads: 25, Converted: 4 },
    { month: 'Mar', Leads: 32, Converted: 6 },
    { month: 'Apr', Leads: 45, Converted: 8 },
    { month: 'May', Leads: totalLeads, Converted: convertedLeads } // Plugs live total
  ];

  // 3. Conversion Funnel
  const funnelStages = {
    'New': leads.filter(l => l.status === 'New').length,
    'Contacted': leads.filter(l => l.status === 'Contacted').length,
    'Interested / Qualified': leads.filter(l => l.status === 'Interested').length,
    'Follow-up / Negotiation': leads.filter(l => l.status === 'Follow-up Pending').length,
    'Converted / Closed': convertedLeads
  };

  const funnelData = Object.keys(funnelStages).map(stage => ({
    stage,
    Leads: funnelStages[stage]
  }));

  // 4. Sales Team Performance
  const teamPerformance = leads.reduce((acc, lead) => {
    const name = lead.assignedSalesperson;
    if (!acc[name]) {
      acc[name] = { name, Converted: 0, Active: 0 };
    }
    if (lead.status === 'Converted') {
      acc[name].Converted += 1;
    } else if (lead.status !== 'Lost') {
      acc[name].Active += 1;
    }
    return acc;
  }, {});

  const barData = Object.values(teamPerformance);

  // Top Performing Salesperson Calculation
  let topSalesperson = { name: "N/A", converted: 0, active: 0 };
  barData.forEach(member => {
    if (member.Converted > topSalesperson.converted) {
      topSalesperson = { name: member.name, converted: member.Converted, active: member.Active };
    }
  });

  // Recent Actions (Dynamic Log based on leads state)
  const recentActivities = leads
    .flatMap(lead => 
      (lead.timeline || []).map(t => ({
        ...t,
        leadName: lead.name,
        leadId: lead.id,
        salesperson: lead.assignedSalesperson
      }))
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in select-none">
      
      {/* KPI Cards Row */}
      <div className="grid grid-cols-5 gap-5">
        
        {/* KPI 1: Total Leads */}
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Leads</span>
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-800 leading-none">{totalLeads}</span>
            <div className="flex items-center gap-1 mt-1.5 text-emerald-600 font-semibold text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>+12.4% vs last month</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Converted Leads */}
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Converted</span>
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-800 leading-none">{convertedLeads}</span>
            <div className="flex items-center gap-1 mt-1.5 text-emerald-600 font-semibold text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>+8.2% conversion trend</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Conversion Rate */}
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Conversion Rate</span>
            <div className="p-2 bg-violet-50 rounded-lg text-violet-600">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-800 leading-none">{conversionRate}%</span>
            <div className="flex items-center gap-1 mt-1.5 text-indigo-600 font-semibold text-xs">
              <Sparkles className="h-3 w-3" />
              <span>Industry leading score</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Pending Follow-ups */}
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Follow-ups</span>
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-800 leading-none">{pendingFollowups}</span>
            <div className="flex items-center gap-1 mt-1.5 text-rose-500 font-semibold text-xs">
              <AlertTriangle className="h-3 w-3" />
              <span>Requires action</span>
            </div>
          </div>
        </div>

        {/* KPI 5: Revenue Estimate */}
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Revenue Closed</span>
            <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
              <BadgeIndianRupee className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-extrabold text-slate-800 leading-none truncate block">
              {formatCurrency(monthlyRevenue)}
            </span>
            <div className="flex items-center gap-1 mt-1.5 text-emerald-600 font-semibold text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>Target met this week</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Grid: Charts & AI Insights */}
      <div className="grid grid-cols-3 gap-6">
        
        {/* Line Chart: Monthly Lead Trend */}
        <div className="col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-800 mb-0.5">Monthly Lead Acquisition</h2>
              <p className="text-xs text-slate-400 font-medium">Acquisition and conversion trends over past 5 months</p>
            </div>
            <span className="text-xs font-semibold bg-slate-50 border border-slate-100 px-3 py-1 rounded-md text-slate-500">Live Forecast</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorConverted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 500 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 500 }} />
                <ChartTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600, color: '#475569', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="Leads" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorLeads)" />
                <Area type="monotone" dataKey="Converted" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorConverted)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Leads by Source */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-800 mb-0.5">Leads by Channel Source</h2>
            <p className="text-xs text-slate-400 font-medium">Traffic and incoming enquiries channel distribution</p>
          </div>
          <div className="h-60 flex flex-col justify-center items-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #f1f5f9' }} />
              </PieChart>
            </ResponsiveContainer>
            {/* Absolute Center Metric */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-slate-800 leading-none">{totalLeads}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Total</span>
            </div>
          </div>
          {/* Custom Labels Grid */}
          <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] font-semibold text-slate-600">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className="truncate">{entry.name} ({entry.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart: Conversion Funnel */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-800 mb-0.5">Sales Funnel Analysis</h2>
            <p className="text-xs text-slate-400 font-medium">Counts at each stage of dealership funnel</p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <YAxis dataKey="stage" type="category" width={90} tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 10, fontWeight: 600 }} />
                <ChartTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #f1f5f9' }} />
                <Bar dataKey="Leads" fill="#818cf8" radius={[0, 4, 4, 0]} barSize={12}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.stage.includes('Converted') ? '#10b981' : '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Performance Horizontal Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-800 mb-0.5">Executive Leaderboard</h2>
              <p className="text-xs text-slate-400 font-medium">Salesperson booking conversions & pipeline</p>
            </div>
            <Award className="h-5 w-5 text-indigo-500" />
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 9, fontWeight: 600 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <ChartTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #f1f5f9' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 600 }} />
                <Bar dataKey="Converted" fill="#10b981" stackId="a" radius={[0, 0, 0, 0]} barSize={14} />
                <Bar dataKey="Active" fill="#cbd5e1" stackId="a" radius={[4, 4, 0, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations Panel */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div className="mb-4">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm mb-1">
              <Sparkles className="h-4.5 w-4.5 text-indigo-500 animate-bounce" />
              <span>DriveFlow AI Recommendations</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Data-driven proactive alerts from dealership analytics</p>
          </div>

          <div className="space-y-3.5 flex-1 overflow-y-auto pr-1">
            <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50 flex gap-2.5 items-start">
              <Zap className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 leading-snug">Capitalize on Google Ads</h4>
                <p className="text-[11px] text-slate-500 leading-normal mt-0.5">Google Ads generated 45% more qualified leads this month. Recommend increasing campaign budget on premium SUV segment.</p>
              </div>
            </div>

            <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100/50 flex gap-2.5 items-start">
              <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 leading-snug">Address Response Delays</h4>
                <p className="text-[11px] text-slate-500 leading-normal mt-0.5">Follow-up delays of more than 3 days increased customer drop-off by 12%. Reallocate inactive listings immediately.</p>
              </div>
            </div>

            {pendingFollowups > 0 && (
              <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100/50 flex gap-2.5 items-start">
                <Clock className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-snug">Alert: {pendingFollowups} Critical Leads Pending</h4>
                  <p className="text-[11px] text-slate-500 leading-normal mt-0.5">High probability buyers are waiting. Schedule callbacks to improve closing probability by up to 23%.</p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Footer Row: Top Performer, Traffic Insights & Live Activities */}
      <div className="grid grid-cols-3 gap-6">
        
        {/* Card: Top Performing Salesperson */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-6 rounded-2xl text-white shadow-md relative overflow-hidden flex flex-col justify-between select-none">
          <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-10">
            <Award className="h-44 w-44 text-indigo-400" />
          </div>
          
          <div className="relative z-10">
            <span className="bg-indigo-600/30 text-indigo-300 border border-indigo-500/25 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              Dealer MVP
            </span>
            <div className="flex items-center gap-4 mt-6">
              <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-indigo-400 to-emerald-400 p-0.5">
                <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center font-black text-xl text-white uppercase border border-slate-800">
                  {topSalesperson.name.split(' ').map(n=>n[0]).join('')}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black tracking-tight">{topSalesperson.name}</h3>
                <p className="text-xs text-indigo-200">Senior Customer Associate</p>
              </div>
            </div>
          </div>

          <div className="mt-8 relative z-10 flex items-center justify-between border-t border-slate-800 pt-5">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Deals Converted</span>
              <span className="text-2xl font-black text-emerald-400 mt-1 block">{topSalesperson.converted} sales</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Active Funnel</span>
              <span className="text-sm font-semibold text-slate-200 mt-1 block">{topSalesperson.active} active prospects</span>
            </div>
          </div>
        </div>

        {/* Card: Lead Source Traffic Insights */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-800 mb-0">Lead Source Channels</h2>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">Live Traffic</span>
            </div>
            <div className="space-y-3.5">
              {pieData.map((item, index) => {
                const percentage = totalLeads > 0 ? ((item.value / totalLeads) * 100).toFixed(0) : 0;
                return (
                  <div key={item.name} className="space-y-1 text-xs">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>{item.name}</span>
                      <span className="text-slate-400">{percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%`, backgroundColor: COLORS[index % COLORS.length] }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card: Recent Dealership Activity Log */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-800 mb-0">Showroom Feed</h2>
              <span className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Live Feed</span>
              </span>
            </div>
            <div className="space-y-4">
              {recentActivities.map((act, index) => (
                <div key={index} className="flex gap-3 text-xs leading-normal select-none">
                  <div className="h-7 w-7 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold font-mono text-[10px]">
                    {act.salesperson.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-700 font-medium mb-0.5 truncate">
                      <span className="font-bold text-slate-900">{act.salesperson}</span> {act.type === 'meeting' ? 'conducted showroom meeting with' : act.type === 'test-drive' ? 'completed test drive with' : 'updated'} <span className="font-bold text-indigo-600">{act.leadName}</span>
                    </p>
                    <span className="text-[10px] text-slate-400 font-semibold">{act.timestamp}</span>
                  </div>
                </div>
              ))}
              {recentActivities.length === 0 && (
                <div className="text-center py-6 text-slate-400 font-semibold text-xs">
                  No showroom activity logged yet.
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
