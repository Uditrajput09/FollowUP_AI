import React from 'react';
import { useApp } from '../../context/AppContext';
import { PriorityBadge, StatusBadge, ChannelBadge } from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { 
  SendHorizontal, 
  CheckCircle, 
  Clock, 
  ArrowRight, 
  ExternalLink, 
  Sparkles,
  Flame
} from 'lucide-react';
import { FollowUpItem } from '../../types';

export const PriorityFollowUps: React.FC = () => {
  const { followUps, openQuickSend, markFollowUpComplete, snoozeFollowUp, navigate } = useApp();

  // Show top priority / overdue / due today items
  const priorityItems = followUps
    .filter(f => f.status !== 'Completed')
    .slice(0, 6);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900">Priority Follow-Up Queue</h3>
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-extrabold text-rose-700">
              {followUps.filter(f => f.status === 'Overdue').length} Overdue
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Ranked by AI lead urgency, buying intent, and promised commitments.
          </p>
        </div>

        <button
          onClick={() => navigate('queue')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700 self-start sm:self-auto"
        >
          View Full Queue ({followUps.length})
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto mt-2">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <th className="py-3 px-2">Prospect & Company</th>
              <th className="py-3 px-2">Deal Value</th>
              <th className="py-3 px-2">Intent</th>
              <th className="py-3 px-2">Priority</th>
              <th className="py-3 px-2">Status</th>
              <th className="py-3 px-2">Due Date</th>
              <th className="py-3 px-2">Recommended Action</th>
              <th className="py-3 px-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {priorityItems.map((item) => (
              <tr 
                key={item.id}
                className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                onClick={() => navigate('prospect-detail', item.prospectId)}
              >
                {/* Prospect & Company */}
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-700 font-bold text-xs border border-brand-100">
                      {item.prospectName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 hover:text-brand-600 transition flex items-center gap-1">
                        {item.prospectName}
                        {item.priority === 'Critical' && (
                          <Flame className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">{item.company}</div>
                    </div>
                  </div>
                </td>

                {/* Deal Value */}
                <td className="py-3 px-2 font-bold text-slate-900">
                  {formatCurrency(item.dealValue)}
                </td>

                {/* Intent Score */}
                <td className="py-3 px-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-12 bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.intentScore >= 85 ? 'bg-emerald-500' : item.intentScore >= 70 ? 'bg-brand-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${item.intentScore}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-slate-700">{item.intentScore}%</span>
                  </div>
                </td>

                {/* Priority */}
                <td className="py-3 px-2">
                  <PriorityBadge priority={item.priority} />
                </td>

                {/* Status */}
                <td className="py-3 px-2">
                  <StatusBadge status={item.status} />
                </td>

                {/* Due Date */}
                <td className="py-3 px-2 whitespace-nowrap text-[11px] font-mono text-slate-600">
                  {formatDate(item.dueDate)}
                </td>

                {/* Recommended Action */}
                <td className="py-3 px-2 max-w-xs truncate text-xs text-slate-600" title={item.recommendedAction}>
                  <div className="flex items-center gap-1.5 truncate">
                    <Sparkles className="w-3 h-3 text-brand-500 flex-shrink-0" />
                    <span className="truncate">{item.recommendedAction}</span>
                  </div>
                </td>

                {/* Action Buttons */}
                <td className="py-3 px-2 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => openQuickSend(item)}
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-600 hover:bg-brand-500 px-2.5 py-1.5 text-xs font-bold text-white shadow-sm transition"
                      title="AI Draft & 1-Click Send"
                    >
                      <SendHorizontal className="w-3.5 h-3.5" />
                      <span>Draft & Send</span>
                    </button>

                    <button
                      onClick={() => markFollowUpComplete(item.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition"
                      title="Mark Complete"
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => snoozeFollowUp(item.id, 2)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
                      title="Snooze 2 Days"
                    >
                      <Clock className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
