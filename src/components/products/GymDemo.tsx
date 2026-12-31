import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

type GymTab = 'overview' | 'members' | 'attendance' | 'renewals' | 'payments';

const WEEKLY_DATA = [
  { day: 'Mon', count: 64 },
  { day: 'Tue', count: 78 },
  { day: 'Wed', count: 70 },
  { day: 'Thu', count: 88 },
  { day: 'Fri', count: 82 },
  { day: 'Sat', count: 96 },
  { day: 'Sun', count: 48 },
];

export const GymDemo: React.FC = () => {
  const [tab, setTab] = useState<GymTab>('overview');

  const tabs: Array<{ id: GymTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'members', label: 'Members' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'renewals', label: 'Renewals' },
    { id: 'payments', label: 'Payments' },
  ];

  return (
    <div className="rounded-xl border border-border-corporate bg-white p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border-corporate">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-violet">
            Interactive Concept Demonstration
          </span>
          <h3 className="text-lg font-semibold text-graphite mt-0.5">
            Gym Management Workspace (Sample Data)
          </h3>
        </div>
        <a
          href="/request-demo/?product=gym-management"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-graphite hover:bg-graphite-secondary text-white text-xs font-medium transition-colors self-start sm:self-auto"
        >
          <span>Request Live Demo</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Gym preview sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              tab === t.id
                ? 'bg-graphite text-white'
                : 'bg-cloud-white text-secondary-text hover:text-graphite border border-border-corporate'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Dynamic Content Panels */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="p-3.5 rounded-lg bg-cloud-white border border-border-corporate">
              <div className="text-xs text-muted-text">Active Memberships</div>
              <div className="text-2xl font-bold text-graphite mt-1">248</div>
            </div>
            <div className="p-3.5 rounded-lg bg-cloud-white border border-border-corporate">
              <div className="text-xs text-muted-text">Renewals Due (7d)</div>
              <div className="text-2xl font-bold text-brand-violet mt-1">18</div>
            </div>
            <div className="p-3.5 rounded-lg bg-cloud-white border border-border-corporate col-span-2 lg:col-span-1">
              <div className="text-xs text-muted-text">Outstanding Dues</div>
              <div className="text-2xl font-bold text-graphite mt-1">₹14,500</div>
            </div>
          </div>

          <div className="lg:col-span-8 p-4 rounded-lg bg-cloud-white border border-border-corporate flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-graphite">
                Weekly Attendance (Sample Check-ins)
              </span>
              <span className="text-[11px] text-muted-text">Peak: Saturday (96)</span>
            </div>
            <div className="flex items-end gap-3 h-36 pt-2">
              {WEEKLY_DATA.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full rounded-t transition-all duration-300 ${
                      d.day === 'Sat' ? 'bg-brand-violet' : 'bg-graphite/25'
                    }`}
                    style={{ height: `${d.count}%` }}
                  />
                  <span className="text-[11px] text-muted-text">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'members' && (
        <div className="divide-y divide-border-corporate border border-border-corporate rounded-lg px-4">
          {[
            { name: 'Rahul Menon', plan: 'Quarterly Strength', status: 'Active' },
            { name: 'Ananya Nair', plan: 'Monthly Fitness', status: 'Renewal Due' },
            { name: 'Meera Thomas', plan: 'Annual Wellness', status: 'Active' },
            { name: 'Deepak Raj', plan: 'Boxing Club', status: 'Expired' },
          ].map((m) => (
            <div key={m.name} className="py-3 flex items-center justify-between text-sm">
              <div>
                <div className="font-semibold text-graphite">{m.name}</div>
                <div className="text-xs text-muted-text">{m.plan}</div>
              </div>
              <span className="px-2.5 py-0.5 rounded-md bg-cloud-white border border-border-corporate text-xs font-medium text-graphite">
                {m.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === 'attendance' && (
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-cloud-white border border-border-corporate flex items-center justify-between">
            <span className="text-sm font-medium text-graphite">Today&apos;s Recorded Check-ins</span>
            <strong className="text-lg text-brand-violet">96 Members</strong>
          </div>
          <div className="divide-y divide-border-corporate border border-border-corporate rounded-lg px-4 text-sm">
            <div className="py-2.5 flex justify-between"><span>06:45 AM — Rahul Menon</span><span className="text-status-success font-medium">Checked In</span></div>
            <div className="py-2.5 flex justify-between"><span>07:10 AM — Ananya Nair</span><span className="text-status-success font-medium">Checked In</span></div>
            <div className="py-2.5 flex justify-between"><span>07:35 AM — Karthik Varma</span><span className="text-status-success font-medium">Checked In</span></div>
          </div>
        </div>
      )}

      {tab === 'renewals' && (
        <div className="divide-y divide-border-corporate border border-border-corporate rounded-lg px-4 text-sm">
          <div className="py-3 flex justify-between items-center">
            <div><div className="font-semibold text-graphite">Ananya Nair</div><div className="text-xs text-muted-text">Monthly Plan • Expires in 3 days</div></div>
            <span className="px-2.5 py-1 rounded bg-soft-lavender text-brand-violet text-xs font-semibold">Reminder Queued</span>
          </div>
          <div className="py-3 flex justify-between items-center">
            <div><div className="font-semibold text-graphite">Deepak Raj</div><div className="text-xs text-muted-text">Boxing Club • Expired 2 days ago</div></div>
            <span className="px-2.5 py-1 rounded bg-red-50 text-status-error text-xs font-semibold">Follow-up Needed</span>
          </div>
        </div>
      )}

      {tab === 'payments' && (
        <div className="divide-y divide-border-corporate border border-border-corporate rounded-lg px-4 text-sm">
          <div className="py-3 flex justify-between items-center">
            <div><div className="font-semibold text-graphite">Meera Thomas</div><div className="text-xs text-muted-text">Annual Plan • Paid ₹12,000</div></div>
            <span className="text-status-success font-semibold text-xs">Settled</span>
          </div>
          <div className="py-3 flex justify-between items-center">
            <div><div className="font-semibold text-graphite">Karthik Varma</div><div className="text-xs text-muted-text">Personal Training • ₹2,500 pending</div></div>
            <span className="text-status-error font-semibold text-xs">Balance Due</span>
          </div>
        </div>
      )}
    </div>
  );
};
