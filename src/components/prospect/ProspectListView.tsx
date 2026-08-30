import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { RiskBadge } from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { LeadStage } from '../../types';
import { 
  Search, 
  Users, 
  ExternalLink, 
  Flame, 
  ShieldAlert, 
  TrendingUp, 
  Building2,
  Mail,
  Phone,
  Sparkles
} from 'lucide-react';

export const ProspectListView: React.FC = () => {
  const { prospects, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');

  const filteredProspects = useMemo(() => {
    return prospects.filter((p) => {
      const matchesSearch = 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.company.toLowerCase().includes(search.toLowerCase()) ||
        p.position.toLowerCase().includes(search.toLowerCase());
      
      const matchesStage = stageFilter === 'all' || p.stage === stageFilter;
      const matchesRisk = riskFilter === 'all' || p.riskLevel === riskFilter;

      return matchesSearch && matchesStage && matchesRisk;
    });
  }, [prospects, search, stageFilter, riskFilter]);

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Prospects 360 Directory
            <span className="rounded-full bg-brand-100 text-brand-700 px-2.5 py-0.5 text-xs font-extrabold">
              {filteredProspects.length} Accounts
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Complete real-time intelligence for all active enterprise prospects and opportunities.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by prospect name, company, or job title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs text-slate-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="w-full sm:w-48">
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value="all">All Stages</option>
            <option value="Discovery">Discovery</option>
            <option value="Evaluation">Evaluation</option>
            <option value="Proposal">Proposal</option>
            <option value="Negotiation">Negotiation</option>
            <option value="Contracting">Contracting</option>
          </select>
        </div>

        <div className="w-full sm:w-48">
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value="all">All Risk Levels</option>
            <option value="Critical">Critical Risk</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>
        </div>
      </div>

      {/* Grid of Prospects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProspects.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate('prospect-detail', p.id)}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card hover:border-brand-300 hover:shadow-card-hover transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={p.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                    alt={p.name}
                    className="h-11 w-11 rounded-xl object-cover ring-1 ring-slate-200"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm group-hover:text-brand-600 transition flex items-center gap-1.5">
                      {p.name}
                      {p.riskLevel === 'Critical' && (
                        <Flame className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
                      )}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{p.position}</p>
                    <p className="text-xs text-brand-700 font-semibold">{p.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold font-mono text-sm text-slate-900">{formatCurrency(p.dealValue)}</div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">{p.stage}</span>
                </div>
              </div>

              {/* Gauges mini summary */}
              <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl border border-slate-100 mb-3 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Intent</span>
                  <div className="font-bold text-xs text-emerald-600 font-mono">{p.intentScore}%</div>
                </div>
                <div className="border-x border-slate-200">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Lead Score</span>
                  <div className="font-bold text-xs text-brand-600 font-mono">{p.leadScore}/100</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Cold Risk</span>
                  <div className={`font-bold text-xs font-mono ${p.riskOfColdness >= 70 ? 'text-rose-600' : 'text-slate-700'}`}>
                    {p.riskOfColdness}%
                  </div>
                </div>
              </div>

              {/* AI Summary snippet */}
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                {p.aiSummary}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <RiskBadge riskLevel={p.riskLevel} />
              <span className="text-xs font-bold text-brand-600 group-hover:translate-x-0.5 transition flex items-center gap-1">
                View 360 Intel →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
