import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  PhoneCall, 
  Mail, 
  Calendar, 
  CheckCircle2, 
  Sparkles, 
  SendHorizontal, 
  Activity 
} from 'lucide-react';
import { ActivityItem } from '../../types';

export const RecentActivity: React.FC = () => {
  const { activities } = useApp();

  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'call_analyzed':
        return <PhoneCall className="w-3.5 h-3.5 text-blue-600" />;
      case 'email_analyzed':
        return <Mail className="w-3.5 h-3.5 text-indigo-600" />;
      case 'meeting_analyzed':
        return <Calendar className="w-3.5 h-3.5 text-purple-600" />;
      case 'follow_up_completed':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />;
      case 'recommendation_generated':
        return <Sparkles className="w-3.5 h-3.5 text-amber-600" />;
      case 'message_sent':
        return <SendHorizontal className="w-3.5 h-3.5 text-brand-600" />;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Live Agent Activity Feed</h3>
            <p className="text-xs text-slate-500">Real-time stream of conversations analyzed and actions dispatched.</p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          Live Ingestion
        </span>
      </div>

      <div className="divide-y divide-slate-100 mt-2">
        {activities.slice(0, 5).map((act) => (
          <div key={act.id} className="py-3 flex items-start gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 border border-slate-200 flex-shrink-0 mt-0.5">
              {getActivityIcon(act.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {act.title}
                </p>
                <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">{act.timestamp}</span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug">{act.description}</p>
              <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1 font-medium">
                <span>Prospect: <strong className="text-slate-700">{act.prospectName}</strong> ({act.company})</span>
                <span>•</span>
                <span>Actor: <strong className="text-brand-600">{act.actor}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
