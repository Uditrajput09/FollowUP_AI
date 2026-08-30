import React from 'react';
import { Priority, FollowUpStatus, RiskLevel, ChannelType } from '../../types';
import { getPriorityColor, getStatusColor } from '../../utils/formatters';
import { 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  Mail, 
  MessageSquare, 
  PhoneCall, 
  Flame, 
  ShieldAlert 
} from 'lucide-react';

export const PriorityBadge: React.FC<{ priority: Priority; size?: 'sm' | 'md' }> = ({ priority, size = 'sm' }) => {
  const colors = getPriorityColor(priority);
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs font-semibold' : 'px-2.5 py-1 text-xs font-bold';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border shadow-sm ${colors.bg} ${sizeClasses}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${colors.dot} ${priority === 'Critical' ? 'animate-ping' : ''}`} />
      {priority}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: FollowUpStatus; size?: 'sm' | 'md' }> = ({ status, size = 'sm' }) => {
  const colors = getStatusColor(status);
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs font-medium' : 'px-2.5 py-1 text-xs font-medium';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md ${colors.bg} ${sizeClasses}`}>
      {status === 'Overdue' && <AlertCircle className="w-3 h-3 text-rose-600 animate-pulse" />}
      {status === 'Due Today' && <Clock className="w-3 h-3 text-amber-600" />}
      {status === 'Completed' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
      {status === 'Upcoming' && <Clock className="w-3 h-3 text-blue-500" />}
      {status === 'Waiting for Reply' && <MessageSquare className="w-3 h-3 text-purple-500" />}
      {status === 'Snoozed' && <Clock className="w-3 h-3 text-slate-400" />}
      {status}
    </span>
  );
};

export const RiskBadge: React.FC<{ riskLevel: RiskLevel; riskScore?: number }> = ({ riskLevel, riskScore }) => {
  let badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  let icon = <ShieldAlert className="w-3 h-3 text-emerald-600" />;

  if (riskLevel === 'Critical') {
    badgeStyle = 'bg-rose-50 text-rose-700 border-rose-200';
    icon = <Flame className="w-3 h-3 text-rose-600 animate-pulse" />;
  } else if (riskLevel === 'High') {
    badgeStyle = 'bg-amber-50 text-amber-700 border-amber-200';
    icon = <AlertCircle className="w-3 h-3 text-amber-600" />;
  } else if (riskLevel === 'Medium') {
    badgeStyle = 'bg-blue-50 text-blue-700 border-blue-200';
    icon = <Clock className="w-3 h-3 text-blue-600" />;
  }

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-semibold ${badgeStyle}`}>
      {icon}
      {riskScore !== undefined ? `${riskLevel} (${riskScore}%)` : riskLevel}
    </span>
  );
};

export const ChannelBadge: React.FC<{ channel: ChannelType }> = ({ channel }) => {
  switch (channel) {
    case 'Email':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
          <Mail className="w-3 h-3" /> Email
        </span>
      );
    case 'LinkedIn':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-sky-50 text-sky-800 border border-sky-100">
          <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34m1.39 9.74v-8.37H5.07v8.37h2.78z"/></svg>
          LinkedIn
        </span>
      );
    case 'SMS':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
          <MessageSquare className="w-3 h-3" /> SMS
        </span>
      );
    case 'Call Script':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
          <PhoneCall className="w-3 h-3" /> Call Script
        </span>
      );
  }
};
