import React from 'react';
import { useApp } from '../../context/AppContext';
import { RiskBadge } from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { 
  Flame, 
  AlertTriangle, 
  ArrowRight, 
  SendHorizontal, 
  ShieldAlert,
  Clock
} from 'lucide-react';

export const LeadsAtRisk: React.FC = () => {
  const { prospects, followUps, openQuickSend, navigate } = useApp();

  // Find leads with High or Critical coldness risk
  const atRiskLeads = prospects
    .filter(p => p.riskLevel === 'Critical' || p.riskLevel === 'High')
    .sort((a, b) => b.riskOfColdness - a.riskOfColdness)
    .slice(0, 4);

  return (
    <div className="rounded-2xl border border-red-200/80 bg-gradient-to-b from-white to-red-50/20 p-5 shadow-card">
      <div className="flex items-center justify-between pb-4 border-b border-red-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <Flame className="h-4 w-4 fill-current animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Leads at Risk of Going Cold</h3>
            <p className="text-xs text-slate-500">
              High-value opportunities with prolonged inactivity or missed commitments.
            </p>
          </div>
        </div>
        <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700">
          {atRiskLeads.length} Urgent Deals
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
        {atRiskLeads.map((lead) => {
          const matchingFollowUp = followUps.find(f => f.prospectId === lead.id);

          return (
            <div
              key={lead.id}
              onClick={() => navigate('prospect-detail', lead.id)}
              className="rounded-xl border border-red-200/60 bg-white p-4 shadow-sm hover:shadow-md hover:border-red-300 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm group-hover:text-brand-600 transition">
                        {lead.name}
                      </h4>
                      <RiskBadge riskLevel={lead.riskLevel} riskScore={lead.riskOfColdness} />
                    </div>
                    <p className="text-xs text-slate-500 font-medium">{lead.company} • {lead.position}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-slate-900">
                      {formatCurrency(lead.dealValue)}
                    </span>
                    <div className="text-[10px] text-rose-600 font-semibold flex items-center justify-end gap-1">
                      <Clock className="w-3 h-3" />
                      {lead.daysInactive} days inactive
                    </div>
                  </div>
                </div>

                <div className="mt-3 rounded-lg bg-red-50/60 border border-red-100 p-2.5 text-xs text-red-950">
                  <span className="font-bold text-red-800 flex items-center gap-1 mb-0.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                    AI Prescription:
                  </span>
                  <p className="text-slate-700 text-[11px] leading-relaxed">
                    {matchingFollowUp ? matchingFollowUp.recommendedAction : 'Send personalized re-engagement message immediately to prevent deal drop-off.'}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                <span className="text-[11px] text-slate-400 font-medium">
                  Last contact: {lead.daysInactive} days ago ({formatDate(lead.lastContactDate)})
                </span>

                <button
                  onClick={() => {
                    if (matchingFollowUp) {
                      openQuickSend(matchingFollowUp);
                    } else {
                      navigate('generator', lead.id);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  Rescue Deal
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
