import React from 'react';
import { useApp } from '../../context/AppContext';
import { ActiveView } from '../../types';
import { 
  LayoutDashboard, 
  ListOrdered, 
  Users, 
  MessageSquareText, 
  Sparkles, 
  BarChart3, 
  SendHorizontal, 
  Settings, 
  ShieldCheck, 
  Layers,
  Flame
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeView, navigate, followUps, currentRep, recommendations } = useApp();

  const overdueCount = followUps.filter(f => f.status === 'Overdue').length;
  const pendingRecs = recommendations.filter(r => !r.isExecuted).length;

  const navItems: { id: ActiveView; label: string; icon: React.ReactNode; badge?: number; badgeVariant?: 'red' | 'blue' }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      id: 'queue',
      label: 'Follow-Up Queue',
      icon: <ListOrdered className="h-4 w-4" />,
      badge: overdueCount > 0 ? overdueCount : undefined,
      badgeVariant: 'red'
    },
    {
      id: 'prospects',
      label: 'Prospects 360',
      icon: <Users className="h-4 w-4" />,
    },
    {
      id: 'conversations',
      label: 'Conversation AI',
      icon: <MessageSquareText className="h-4 w-4" />,
    },
    {
      id: 'next-action',
      label: 'AI Next Best Action',
      icon: <Sparkles className="h-4 w-4" />,
      badge: pendingRecs > 0 ? pendingRecs : undefined,
      badgeVariant: 'blue'
    },
    {
      id: 'generator',
      label: 'Message Studio',
      icon: <SendHorizontal className="h-4 w-4" />,
    },
    {
      id: 'analytics',
      label: 'Sales Analytics',
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      id: 'messages',
      label: 'Messages & Drafts',
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: 'settings',
      label: 'Settings & Integrations',
      icon: <Settings className="h-4 w-4" />,
    },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-slate-900 text-slate-300 flex flex-col justify-between hidden md:flex min-h-screen">
      {/* Brand Logo & Tagline */}
      <div>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 text-white shadow-glow-brand">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-white text-base tracking-tight">FollowUp<span className="text-brand-400">AI</span></span>
              <span className="rounded bg-brand-500/20 px-1.5 py-0.5 text-[9px] font-bold text-brand-300 border border-brand-400/30">PRO</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Sales Follow-Up Agent</p>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="p-3 space-y-1">
          <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Platform Navigation
          </div>

          {navItems.map((item) => {
            const isActive = activeView === item.id || (item.id === 'prospects' && activeView === 'prospect-detail');
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-white' : 'text-slate-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      item.badgeVariant === 'red'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : 'bg-brand-500/20 text-brand-300 border border-brand-500/40'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Profile & Agent Health Card */}
      <div className="p-3 border-t border-slate-800">
        <div className="rounded-xl bg-slate-850 p-3 border border-slate-800/80 mb-2">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> AI Agent Guard
            </span>
            <span className="text-[11px] font-mono text-emerald-400 font-bold">Active</span>
          </div>
          <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full w-[94%]" />
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
            <span>Commitments Monitored</span>
            <span className="font-semibold text-slate-200">18 active</span>
          </div>
        </div>

        {/* Current User Snapshot */}
        <div className="flex items-center gap-3 px-2 py-1.5">
          <img
            src={currentRep.avatar}
            alt={currentRep.name}
            className="h-8 w-8 rounded-full object-cover ring-2 ring-brand-500/40"
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{currentRep.name}</p>
            <p className="text-[10px] text-slate-400 truncate">{currentRep.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
