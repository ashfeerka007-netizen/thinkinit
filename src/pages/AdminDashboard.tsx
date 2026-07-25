import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Briefcase, 
  Settings, 
  TrendingUp, 
  Search, 
  Check, 
  X, 
  Sparkles, 
  BarChart2, 
  Shield, 
  Database 
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'leads' | 'cms' | 'careers' | 'analytics'>('leads');

  const [leads, setLeads] = useState([
    { id: 'LD-101', company: 'Apex Grooming Co.', contact: 'Marcus Vance', email: 'marcus@apexgrooming.com', industry: 'Barber Shops', size: '11-50', time: 'Today, 10:00 AM', status: 'Pending Review' },
    { id: 'LD-102', company: 'CleanWave Laundry', contact: 'Elena Rostova', email: 'elena@cleanwave.io', industry: 'Laundry Services', size: '1-10', time: 'Yesterday, 4:30 PM', status: 'Contacted' },
    { id: 'LD-103', company: 'Pulse Fitness Chain', contact: 'David Chen', email: 'david@pulsefit.com', industry: 'Gyms & Fitness', size: '51-200', time: 'Jul 24, 2026', status: 'Demo Scheduled' },
  ]);

  const [posts, setPosts] = useState([
    { id: 'P-1', title: 'How AI Hyperlocal Marketplaces Work', status: 'Published', views: '2,480', date: 'Jul 20, 2026' },
    { id: 'P-2', title: 'SOC2 Multi-Tenant Architecture Guide', status: 'Published', views: '1,120', date: 'Jul 14, 2026' },
    { id: 'P-3', title: '2026 White Label Software Trends', status: 'Draft', views: '-', date: 'Jul 24, 2026' },
  ]);

  const toggleLeadStatus = (id: string) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: l.status === 'Contacted' ? 'Demo Scheduled' : 'Contacted' } : l));
  };

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-brand-card p-6 rounded-3xl border border-brand-border">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-primary flex items-center justify-center border border-brand-primary/40">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading font-bold text-xl text-white">ThinkinIT CMS & Lead Portal</h1>
                <span className="px-2 py-0.5 rounded bg-brand-accent/20 text-brand-accent text-[10px] font-mono font-bold">Admin Ready</span>
              </div>
              <p className="text-xs text-slate-400">Live preview of future platform management, lead capture & CMS control</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveTab('leads')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'leads' ? 'bg-brand-primary text-white' : 'bg-brand-dark text-slate-400 hover:text-white'}`}
            >
              Demo Leads ({leads.length})
            </button>
            <button 
              onClick={() => setActiveTab('cms')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'cms' ? 'bg-brand-primary text-white' : 'bg-brand-dark text-slate-400 hover:text-white'}`}
            >
              Blog CMS
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'analytics' ? 'bg-brand-primary text-white' : 'bg-brand-dark text-slate-400 hover:text-white'}`}
            >
              Analytics
            </button>
          </div>
        </div>

        {/* Tab 1: Demo Leads Table */}
        {activeTab === 'leads' && (
          <div className="glass-panel p-6 rounded-3xl border border-brand-border space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-brand-accent" /> Live Inbound Lead Capture
              </h3>
              <span className="text-xs text-slate-400">Showing recent demo requests</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-border text-xs text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4">Lead ID</th>
                    <th className="py-3 px-4">Company</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Industry</th>
                    <th className="py-3 px-4">Submitted</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border/60 text-xs text-slate-200">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-brand-card/60 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-brand-primary">{lead.id}</td>
                      <td className="py-3.5 px-4 font-bold text-white">{lead.company}</td>
                      <td className="py-3.5 px-4">{lead.contact} <br/><span className="text-[10px] text-slate-400">{lead.email}</span></td>
                      <td className="py-3.5 px-4">{lead.industry}</td>
                      <td className="py-3.5 px-4 text-slate-400">{lead.time}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          lead.status === 'Pending Review' ? 'bg-amber-500/20 text-amber-400' :
                          lead.status === 'Contacted' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => toggleLeadStatus(lead.id)}
                          className="px-3 py-1.5 rounded-lg bg-brand-dark border border-brand-border text-xs font-semibold hover:border-brand-primary"
                        >
                          Update Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: CMS Management */}
        {activeTab === 'cms' && (
          <div className="glass-panel p-6 rounded-3xl border border-brand-border space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand-primary" /> Blog & Content CMS
              </h3>
              <button className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5">
                + Create New Post
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {posts.map((p) => (
                <div key={p.id} className="p-5 rounded-2xl bg-brand-card border border-brand-border space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-brand-accent">{p.id}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">{p.status}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{p.title}</h4>
                  <p className="text-[11px] text-slate-400">Views: {p.views} • Published: {p.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Analytics Metrics */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-brand-card border border-brand-border space-y-2">
              <span className="text-xs text-slate-400">Total Inbound Leads</span>
              <h3 className="font-heading font-bold text-3xl text-brand-accent">142 Leads</h3>
              <p className="text-[11px] text-emerald-400">+18% increase this month</p>
            </div>

            <div className="p-6 rounded-3xl bg-brand-card border border-brand-border space-y-2">
              <span className="text-xs text-slate-400">Demo Conversion Rate</span>
              <h3 className="font-heading font-bold text-3xl text-brand-primary">42.8%</h3>
              <p className="text-[11px] text-slate-300">Industry benchmark: 22%</p>
            </div>

            <div className="p-6 rounded-3xl bg-brand-card border border-brand-border space-y-2">
              <span className="text-xs text-slate-400">Database Connection</span>
              <h3 className="font-heading font-bold text-3xl text-emerald-400">PostgreSQL</h3>
              <p className="text-[11px] text-slate-300">Health Check: 100% OK</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
