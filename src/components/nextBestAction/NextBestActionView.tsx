import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PriorityBadge } from '../common/Badge';
import { formatCurrency } from '../../utils/formatters';
import { ActionRecommendation } from '../../types';
import { 
  Sparkles, 
  SendHorizontal, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Calendar, 
  PhoneCall, 
  HelpCircle, 
  TrendingUp, 
  ShieldAlert, 
  Flame,
  ArrowRight,
  Filter
} from 'lucide-react';

export const NextBestActionView: React.FC = () => {
  const { recommendations, executeRecommendation, navigate } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredRecs = recommendations.filter((r) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'proposal') return r.category === 'proposal';
    if (selectedCategory === 'meeting') return r.category === 'meeting' || r.category === 'call';
    if (selectedCategory === 'objection') return r.category === 'objection' || r.category === 'info';
    if (selectedCategory === 'nurture') return r.category === 'nurture' || r.category === 'escalate';
    return true;
  });

  const getCategoryIcon = (cat: ActionRecommendation['category']) => {
    switch (cat) {
      case 'proposal':
        return <FileText className="w-5 h-5 text-brand-600" />;
      case 'meeting':
        return <Calendar className="w-5 h-5 text-indigo-600" />;
      case 'call':
        return <PhoneCall className="w-5 h-5 text-emerald-600" />;
      case 'objection':
      case 'info':
        return <HelpCircle className="w-5 h-5 text-amber-600" />;
      case 'nurture':
      case 'escalate':
        return <Flame className="w-5 h-5 text-rose-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            AI Next Best Action Engine
            <span className="rounded-full bg-brand-100 text-brand-700 px-2.5 py-0.5 text-xs font-extrabold">
              Autonomous Intelligence
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Dynamic recommendations prioritized by probability of deal conversion and urgency.
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'All Recommendations', count: recommendations.length },
          { id: 'proposal', label: 'Proposals & Pricing', count: recommendations.filter(r => r.category === 'proposal').length },
          { id: 'meeting', label: 'Meetings & Calls', count: recommendations.filter(r => r.category === 'meeting' || r.category === 'call').length },
          { id: 'objection', label: 'Objections & Compliance', count: recommendations.filter(r => r.category === 'objection' || r.category === 'info').length },
          { id: 'nurture', label: 'Nurture & Escalations', count: recommendations.filter(r => r.category === 'nurture' || r.category === 'escalate').length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedCategory(tab.id)}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === tab.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                selectedCategory === tab.id ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Recommendations Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRecs.map((rec) => (
          <div
            key={rec.id}
            className={`rounded-2xl border p-5 shadow-card transition-all flex flex-col justify-between ${
              rec.isExecuted
                ? 'bg-slate-50/70 border-slate-200 opacity-70'
                : 'bg-white border-slate-200 hover:border-brand-300 hover:shadow-card-hover'
            }`}
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 shadow-sm">
                    {getCategoryIcon(rec.category)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 leading-tight">
                      {rec.actionTitle}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Prospect: <span className="font-semibold text-slate-700">{rec.prospectName}</span> ({rec.company})
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="font-mono font-extrabold text-sm text-slate-900">
                    {formatCurrency(rec.dealValue)}
                  </span>
                  <PriorityBadge priority={rec.priority} />
                </div>
              </div>

              {/* Why AI Recommends It */}
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5 space-y-1.5 mb-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-brand-900">
                  <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                  Why AI recommends this action:
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {rec.whyRecommended}
                </p>
              </div>

              {/* Expected Impact */}
              <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-3 space-y-1 text-xs text-emerald-950">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  Expected Business Impact:
                </div>
                <p className="text-emerald-900 font-medium">
                  {rec.expectedImpact}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Deadline: <strong className="text-slate-700">{rec.suggestedDeadline}</strong></span>
              </div>

              {rec.isExecuted ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> Executed
                </span>
              ) : (
                <button
                  onClick={() => executeRecommendation(rec.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-4 py-2 text-xs font-bold text-white shadow-md transition transform active:scale-95"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  Draft & Execute Action
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
