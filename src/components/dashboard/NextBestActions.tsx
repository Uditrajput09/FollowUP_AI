import React from 'react';
import { useApp } from '../../context/AppContext';
import { PriorityBadge } from '../common/Badge';
import { formatCurrency } from '../../utils/formatters';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  SendHorizontal, 
  FileText, 
  Calendar, 
  PhoneCall, 
  HelpCircle, 
  TrendingUp 
} from 'lucide-react';
import { ActionRecommendation } from '../../types';

export const NextBestActions: React.FC = () => {
  const { recommendations, executeRecommendation, navigate } = useApp();

  const getCategoryIcon = (cat: ActionRecommendation['category']) => {
    switch (cat) {
      case 'proposal':
        return <FileText className="w-4 h-4 text-brand-600" />;
      case 'meeting':
        return <Calendar className="w-4 h-4 text-indigo-600" />;
      case 'call':
        return <PhoneCall className="w-4 h-4 text-emerald-600" />;
      case 'objection':
      case 'info':
        return <HelpCircle className="w-4 h-4 text-amber-600" />;
      default:
        return <Sparkles className="w-4 h-4 text-purple-600" />;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">AI Recommended Next Best Actions</h3>
            <p className="text-xs text-slate-500">
              Proactive revenue-generating tasks generated from conversation intent signals.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('next-action')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700"
        >
          View All Engine Recommendations
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 mt-4">
        {recommendations.slice(0, 6).map((rec) => (
          <div
            key={rec.id}
            className={`rounded-xl border p-4 shadow-sm transition-all flex flex-col justify-between ${
              rec.isExecuted 
                ? 'bg-slate-50 border-slate-200 opacity-60' 
                : 'bg-white border-slate-200 hover:border-brand-300 hover:shadow-card-hover'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 border border-slate-200">
                    {getCategoryIcon(rec.category)}
                  </div>
                  <PriorityBadge priority={rec.priority} />
                </div>
                <span className="font-bold text-xs text-slate-900 font-mono">
                  {formatCurrency(rec.dealValue)}
                </span>
              </div>

              <h4 className="font-bold text-slate-900 text-xs mb-1 line-clamp-2">
                {rec.actionTitle}
              </h4>
              <p className="text-[11px] text-slate-500 font-medium mb-2.5">
                Prospect: <strong className="text-slate-700">{rec.prospectName}</strong> ({rec.company})
              </p>

              {/* Why AI Recommends It */}
              <div className="rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-700 border border-slate-100 space-y-1">
                <div className="font-semibold text-slate-900 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-brand-500" />
                  Why AI recommends it:
                </div>
                <p className="text-slate-600 leading-snug">
                  {rec.whyRecommended}
                </p>
              </div>

              {/* Expected Impact */}
              <div className="mt-2 flex items-start gap-1.5 text-[11px] text-emerald-800 bg-emerald-50/70 p-2 rounded-lg border border-emerald-100">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold">Expected Impact:</strong> {rec.expectedImpact}
                </span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>Deadline: {rec.suggestedDeadline}</span>
              </div>

              {rec.isExecuted ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> Executed
                </span>
              ) : (
                <button
                  onClick={() => executeRecommendation(rec.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-brand-600 hover:bg-brand-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  Execute Action
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
