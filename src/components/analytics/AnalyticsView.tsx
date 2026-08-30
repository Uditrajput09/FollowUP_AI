import React from 'react';
import { useApp } from '../../context/AppContext';
import { SALES_REPS } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { 
  BarChart3, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  DollarSign, 
  Users, 
  Flame, 
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { kpis, prospects, followUps } = useApp();

  const repsLeaderboard = [
    { name: 'Maria Santos', role: 'Strategic AE', rate: 94, pipeline: 1650000, completed: 42, missed: 2, avatar: SALES_REPS[2].avatar },
    { name: 'Jordan Lee', role: 'Enterprise AE', rate: 91, pipeline: 980000, completed: 35, missed: 3, avatar: SALES_REPS[1].avatar },
    { name: 'Alex Rivera (You)', role: 'Senior AE', rate: 87, pipeline: 1240000, completed: 38, missed: 4, avatar: SALES_REPS[0].avatar },
    { name: 'Devon Carter', role: 'Account Executive', rate: 79, pipeline: 790000, completed: 26, missed: 7, avatar: SALES_REPS[3].avatar },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Sales Performance & Follow-Up Analytics
            <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-extrabold">
              Real-Time ROI
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Measure how automated follow-up discipline shortens sales cycles and prevents lead churn.
          </p>
        </div>
      </div>

      {/* Top 4 Impact KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase mb-1">
            <span>Avg Response Speed</span>
            <Clock className="w-4 h-4 text-brand-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">4.2 Hours</div>
          <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> 68% faster than industry standard (24h)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase mb-1">
            <span>Missed Commitments</span>
            <AlertCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {followUps.filter(f => f.status === 'Overdue').length} Active
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Down from 19 last month (-58%)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase mb-1">
            <span>Lead Win Rate Lift</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">+34%</div>
          <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Deals closed with &lt;24h follow-ups
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase mb-1">
            <span>Rescued Pipeline</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">$385K</div>
          <p className="text-xs text-emerald-600 font-semibold mt-1">
            Protected from coldness decay this quarter
          </p>
        </div>
      </div>

      {/* 2 Middle Charts: Speed vs Conversion & Completion Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Rate by Follow-Up Speed */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Conversion Rate by Follow-Up Response Time</h3>
            <p className="text-xs text-slate-500">Speed to lead directly impacts deal win probability.</p>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Within 2 Hours (Ultra Fast)
                </span>
                <span className="text-emerald-700 font-mono font-extrabold">48.5% Close Rate</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full w-[48.5%]" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-brand-500" />
                  2 to 24 Hours (Same Day)
                </span>
                <span className="text-brand-700 font-mono font-extrabold">34.2% Close Rate</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-brand-500 h-full rounded-full w-[34.2%]" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  24 to 72 Hours (Delayed)
                </span>
                <span className="text-amber-700 font-mono font-extrabold">16.8% Close Rate</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full w-[16.8%]" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  &gt; 72 Hours / Missed Commitment (Cold)
                </span>
                <span className="text-rose-700 font-mono font-extrabold">5.1% Close Rate</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full w-[5.1%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Follow-Up Volume & SLA Compliance */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Weekly Follow-Up SLA Compliance</h3>
            <p className="text-xs text-slate-500">Tasks completed on-time vs overdue over the last 5 weeks.</p>
          </div>

          <div className="grid grid-cols-5 gap-3 pt-4 text-center">
            {[
              { week: 'Week 1', completed: 32, missed: 6, rate: '84%' },
              { week: 'Week 2', completed: 38, missed: 5, rate: '88%' },
              { week: 'Week 3', completed: 41, missed: 4, rate: '91%' },
              { week: 'Week 4', completed: 45, missed: 3, rate: '93%' },
              { week: 'Current', completed: 48, missed: 2, rate: '96%' },
            ].map((w, idx) => (
              <div key={idx} className="flex flex-col items-center justify-end h-48 space-y-2">
                <span className="text-xs font-bold text-slate-900 font-mono">{w.rate}</span>
                <div className="w-10 bg-slate-100 rounded-t-lg h-32 flex flex-col justify-end overflow-hidden">
                  <div className="bg-rose-400 w-full" style={{ height: `${w.missed * 4}%` }} />
                  <div className="bg-brand-600 w-full" style={{ height: `${w.completed * 2}%` }} />
                </div>
                <span className="text-[11px] font-semibold text-slate-500">{w.week}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-100 text-xs font-medium text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-brand-600" /> Completed on-time
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-rose-400" /> Overdue / Delayed
            </span>
          </div>
        </div>
      </div>

      {/* Sales Rep Performance Leaderboard */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4">
        <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Sales Team Follow-Up Leaderboard</h3>
            <p className="text-xs text-slate-500">Rep accountability, pipeline managed, and follow-up completion rate.</p>
          </div>
          <span className="text-xs font-bold text-slate-500">Benchmark: 85% SLA</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-3">Sales Representative</th>
                <th className="py-3 px-3">Pipeline Managed</th>
                <th className="py-3 px-3">Completed Follow-Ups</th>
                <th className="py-3 px-3">Missed Commitments</th>
                <th className="py-3 px-3">Follow-Up SLA Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {repsLeaderboard.map((rep, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition">
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-3">
                      <img src={rep.avatar} alt={rep.name} className="h-8 w-8 rounded-full object-cover ring-1 ring-slate-200" />
                      <div>
                        <div className="font-bold text-slate-900">{rep.name}</div>
                        <div className="text-[11px] text-slate-500">{rep.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 font-mono font-bold text-slate-900">
                    {formatCurrency(rep.pipeline)}
                  </td>
                  <td className="py-3.5 px-3 font-mono text-emerald-600 font-bold">
                    {rep.completed} Done
                  </td>
                  <td className="py-3.5 px-3 font-mono text-rose-600 font-bold">
                    {rep.missed} Missed
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            rep.rate >= 90 ? 'bg-emerald-500' : rep.rate >= 80 ? 'bg-brand-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${rep.rate}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-slate-900">{rep.rate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
