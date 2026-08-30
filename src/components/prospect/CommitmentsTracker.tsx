import React from 'react';
import { Commitment } from '../../types';
import { formatDate } from '../../utils/formatters';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  UserCheck, 
  Building2, 
  Plus 
} from 'lucide-react';

interface CommitmentsTrackerProps {
  commitments: Commitment[];
  onToggleCommitment?: (id: string) => void;
}

export const CommitmentsTracker: React.FC<CommitmentsTrackerProps> = ({
  commitments,
  onToggleCommitment,
}) => {
  const repCommitments = commitments.filter((c) => c.madeBy === 'sales_rep');
  const prospectCommitments = commitments.filter((c) => c.madeBy === 'prospect');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900">Commitments & Promises Tracker</h3>
            <span className="rounded-full bg-brand-50 text-brand-700 px-2 py-0.5 text-xs font-bold border border-brand-100">
              AI Detected
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Explicit promises made during calls or emails by either the sales rep or the prospect.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* Sales Rep Commitments */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xs text-slate-800">
              <UserCheck className="w-4 h-4 text-brand-600" />
              <span>Sales Rep Promises</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">SLA Accountable</span>
          </div>

          {repCommitments.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-2">No pending promises from sales rep.</p>
          ) : (
            <div className="space-y-2.5">
              {repCommitments.map((c) => (
                <div
                  key={c.id}
                  className={`p-3 rounded-lg border text-xs transition ${
                    c.isFulfilled
                      ? 'bg-emerald-50/60 border-emerald-200 text-slate-600'
                      : c.isOverdue
                      ? 'bg-rose-50 border-rose-200 text-rose-950 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-xs leading-snug">{c.description}</p>
                    {c.isOverdue && !c.isFulfilled && (
                      <span className="flex-shrink-0 flex items-center gap-1 rounded bg-rose-200/80 text-rose-800 px-1.5 py-0.5 text-[10px] font-bold">
                        <AlertCircle className="w-3 h-3 text-rose-600" /> Overdue
                      </span>
                    )}
                    {c.isFulfilled && (
                      <span className="flex-shrink-0 flex items-center gap-1 rounded bg-emerald-100 text-emerald-800 px-1.5 py-0.5 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Done
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/50 text-[11px] text-slate-500">
                    <span className="font-mono">Promised: {formatDate(c.dueDate)}</span>
                    <span className="font-medium text-slate-600">By: {c.speakerName}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Prospect Commitments */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xs text-slate-800">
              <Building2 className="w-4 h-4 text-purple-600" />
              <span>Prospect Commitments</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">Buyer Next Steps</span>
          </div>

          {prospectCommitments.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-2">No pending commitments from prospect.</p>
          ) : (
            <div className="space-y-2.5">
              {prospectCommitments.map((c) => (
                <div
                  key={c.id}
                  className={`p-3 rounded-lg border text-xs transition ${
                    c.isFulfilled
                      ? 'bg-emerald-50/60 border-emerald-200 text-slate-600'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <p className="font-semibold text-xs leading-snug">{c.description}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/50 text-[11px] text-slate-500">
                    <span className="font-mono">Agreed Date: {formatDate(c.dueDate)}</span>
                    <span className="font-medium text-slate-600">By: {c.speakerName}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
