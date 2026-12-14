import React, { useState } from 'react';
import { Building2, CheckCircle2, PhoneCall, Plus } from 'lucide-react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { Avatar } from '../../components/Common/Avatar';
import { CRM_CONTACTS, INITIAL_CRM_DEALS } from '../../data/dashboardData';
import type { CrmDeal } from '../../types/skote';
import { useTheme } from '../../context/ThemeContext';

export const CrmContactsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <Breadcrumb title="CRM Contacts" breadcrumbItem="Contacts" parentTitle="CRM" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {CRM_CONTACTS.map((c) => (
          <div key={c.id} className="skote-card flex flex-col justify-between p-5 text-center">
            <div>
              <div className="mx-auto flex justify-center">
                <Avatar src={c.avatar} name={c.name} size="lg" />
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">{c.name}</h3>
              <p className="text-[12.5px] text-[#74788d]">{c.role} · {c.company}</p>
              <p className="mt-2 text-[12px] text-[#74788d]">{c.email}</p>
              <p className="text-[12px] text-[#74788d] tabular-nums">{c.phone}</p>
            </div>
            <div className="mt-4 border-t border-[#eff2f7] pt-3 dark:border-[#32394e]">
              <span className="text-[12px] text-[#74788d]">Pipeline Value: </span>
              <span className="font-bold text-[#556ee6] tabular-nums">${c.value.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CrmCompaniesPage: React.FC = () => {
  const companies = [
    { name: 'Mercer Architecture', industry: 'Design & Construction', city: 'San Francisco', employees: '180', revenue: '$14.2M' },
    { name: 'Thorne Logistics', industry: 'Supply Chain', city: 'London', employees: '420', revenue: '$42.8M' },
    { name: 'Nordic Cloud AB', industry: 'Cloud Infrastructure', city: 'Stockholm', employees: '95', revenue: '$19.5M' },
    { name: 'Kuroda Robotics', industry: 'Industrial Automation', city: 'Tokyo', employees: '310', revenue: '$68.0M' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb title="Companies" breadcrumbItem="Companies" parentTitle="CRM" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {companies.map((comp) => (
          <div key={comp.name} className="skote-card flex items-center justify-between p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#556ee6]/15 text-[#556ee6]">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">{comp.name}</h3>
                <p className="text-[12.5px] text-[#74788d]">
                  {comp.industry} · {comp.city}
                </p>
              </div>
            </div>
            <div className="text-end tabular-nums">
              <p className="font-bold text-[#495057] dark:text-[#eff2f7]">{comp.revenue}</p>
              <p className="text-[12px] text-[#74788d]">{comp.employees} staff</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CrmDealsPage: React.FC = () => {
  const { addToast } = useTheme();
  const [deals, setDeals] = useState<CrmDeal[]>(INITIAL_CRM_DEALS);
  const stages: CrmDeal['stage'][] = ['Discovery', 'Proposal', 'Negotiation', 'Closed Won'];

  const advanceDeal = (deal: CrmDeal) => {
    const idx = stages.indexOf(deal.stage);
    const nextStage = stages[(idx + 1) % stages.length];
    setDeals((prev) => prev.map((d) => (d.id === deal.id ? { ...d, stage: nextStage } : d)));
    addToast('Deal Updated', `${deal.title} moved to ${nextStage}.`, 'info');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="CRM Deals" breadcrumbItem="Deals" parentTitle="CRM" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stages.map((stage) => {
          const items = deals.filter((d) => d.stage === stage);
          return (
            <div key={stage} className="skote-card p-4">
              <div className="mb-3 flex items-center justify-between border-b border-[#eff2f7] pb-2.5 dark:border-[#32394e]">
                <h3 className="text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7]">{stage}</h3>
                <span className="rounded bg-[#556ee6]/15 px-2 py-0.5 text-[11px] font-bold text-[#556ee6] tabular-nums">
                  {items.length}
                </span>
              </div>
              <div className="space-y-3">
                {items.map((deal) => (
                  <div key={deal.id} className="rounded-md border border-[#eff2f7] bg-[#f8f8fb] p-3.5 dark:border-[#32394e] dark:bg-[#222736]">
                    <p className="font-semibold text-[#495057] dark:text-[#eff2f7]">{deal.title}</p>
                    <p className="mt-0.5 text-[12px] text-[#74788d]">{deal.company}</p>
                    <div className="mt-3 flex items-center justify-between text-[12px] tabular-nums">
                      <span className="font-bold text-[#34c38f]">${deal.amount.toLocaleString()}</span>
                      <span className="text-[#74788d]">{deal.probability}%</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => advanceDeal(deal)}
                      className="mt-2.5 w-full rounded border border-[#ced4da] bg-white py-1 text-[11.5px] font-medium hover:border-[#556ee6] hover:text-[#556ee6] dark:border-[#32394e] dark:bg-[#2a3042]"
                    >
                      Advance Stage
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const CrmLeadsPage: React.FC = () => {
  const { addToast } = useTheme();
  const [leads, setLeads] = useState([
    { id: 'L-1', name: 'Hannah Abbott', company: 'Vanguard Retail', source: 'Organic Search', score: 88, status: 'Qualified' },
    { id: 'L-2', name: 'Devon Brooks', company: 'Atlas Cloud', source: 'Partner Referral', score: 74, status: 'Contacted' },
    { id: 'L-3', name: 'Nadia Al-Mansoor', company: 'Gulf Horizon', source: 'Webinar', score: 92, status: 'Proposal Sent' },
  ]);

  return (
    <div className="space-y-6">
      <Breadcrumb title="CRM Leads" breadcrumbItem="Leads" parentTitle="CRM" />
      <div className="skote-card overflow-x-auto p-5">
        <table className="w-full min-w-[600px] text-start text-[13px]">
          <thead>
            <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] dark:border-[#32394e] dark:bg-[#222736]">
              <th className="px-3.5 py-2.5 text-start font-semibold">Lead</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Company</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Source</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">Lead Score</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {leads.map((l) => (
              <tr key={l.id}>
                <td className="px-3.5 py-3 font-semibold text-[#495057] dark:text-[#eff2f7]">{l.name}</td>
                <td className="px-3.5 py-3 text-[#74788d]">{l.company}</td>
                <td className="px-3.5 py-3 text-[#74788d]">{l.source}</td>
                <td className="px-3.5 py-3 text-end font-bold text-[#556ee6] tabular-nums">{l.score}</td>
                <td className="px-3.5 py-3">
                  <select
                    value={l.status}
                    onChange={(e) => {
                      const val = e.target.value;
                      setLeads((prev) => prev.map((x) => (x.id === l.id ? { ...x, status: val } : x)));
                      addToast('Lead Status Updated', `${l.name} marked as ${val}.`, 'success');
                    }}
                    className="rounded border border-[#ced4da] bg-white px-2 py-1 text-[12px] dark:border-[#32394e] dark:bg-[#222736]"
                  >
                    <option>Contacted</option>
                    <option>Qualified</option>
                    <option>Proposal Sent</option>
                    <option>Converted</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const CrmActivitiesPage: React.FC = () => {
  const { addToast } = useTheme();
  const [items, setItems] = useState([
    { id: 'ca1', type: 'Call', title: 'Discovery call with Olivia Mercer', time: 'Today · 11:30 AM', done: true },
    { id: 'ca2', type: 'Meeting', title: 'Contract terms review with Thorne Logistics', time: 'Tomorrow · 02:00 PM', done: false },
    { id: 'ca3', type: 'Follow-up', title: 'Send revised pricing sheet to Nordic Cloud', time: '18 Oct · 09:00 AM', done: false },
  ]);
  const [note, setNote] = useState('');

  const addActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setItems((prev) => [
      { id: `ca-${Date.now()}`, type: 'Task', title: note.trim(), time: 'Just scheduled', done: false },
      ...prev,
    ]);
    setNote('');
    addToast('Activity Logged', 'New CRM activity added.', 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="CRM Activities" breadcrumbItem="Activities" parentTitle="CRM" />
      <div className="skote-card p-5">
        <form onSubmit={addActivity} className="mb-5 flex gap-2">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Log a new call, meeting, or follow-up..."
            className="h-9 flex-1 rounded-md border border-[#ced4da] px-3 text-[13px] dark:border-[#32394e] dark:bg-[#222736]"
          />
          <button type="submit" className="inline-flex items-center gap-1 rounded-md bg-[#556ee6] px-4 text-[13px] font-medium text-white">
            <Plus className="h-4 w-4" /> Log
          </button>
        </form>

        <div className="space-y-3">
          {items.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-md border border-[#eff2f7] p-3.5 dark:border-[#32394e]">
              <div className="flex items-center gap-3">
                <PhoneCall className="h-4 w-4 text-[#556ee6]" />
                <div>
                  <p className={`font-medium ${a.done ? 'line-through opacity-60' : ''}`}>{a.title}</p>
                  <p className="text-[12px] text-[#74788d]">{a.type} · {a.time}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.map((x) => (x.id === a.id ? { ...x, done: !x.done } : x)))}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[12px] font-medium ${
                  a.done ? 'bg-[#34c38f]/15 text-[#229a6f]' : 'bg-[#f8f8fb] text-[#74788d] dark:bg-[#222736]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{a.done ? 'Completed' : 'Mark Done'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
