import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Settings, 
  User, 
  Sliders, 
  ShieldCheck, 
  Link2, 
  Check, 
  Sparkles, 
  Database, 
  Mail, 
  MessageSquare, 
  Key,
  RotateCcw
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { currentRep, resetToDefaultData } = useApp();

  const [inactivityDays, setInactivityDays] = useState(3);
  const [highValueThreshold, setHighValueThreshold] = useState(50000);
  const [autoEscalate, setAutoEscalate] = useState(true);
  const [apiKey, setApiKey] = useState('');
  const [savedSettings, setSavedSettings] = useState(false);

  const [integrations, setIntegrations] = useState([
    { id: 'salesforce', name: 'Salesforce CRM', desc: 'Bi-directional pipeline sync and commitment logging', connected: true, icon: Database },
    { id: 'gong', name: 'Gong.io Call Transcripts', desc: 'Automated ingestion of recorded sales calls', connected: true, icon: MessageSquare },
    { id: 'gmail', name: 'Google Workspace / Gmail', desc: 'Email thread analysis and 1-click follow-up dispatch', connected: true, icon: Mail },
    { id: 'slack', name: 'Slack Alerts Channel', desc: 'Instant notifications for high-intent leads & overdue SLA alerts', connected: true, icon: MessageSquare },
    { id: 'hubspot', name: 'HubSpot Sales Hub', desc: 'Contact lifecycle and deals sync', connected: false, icon: Database },
    { id: 'snowflake', name: 'Snowflake Warehouse', desc: 'Enterprise data warehouse pipeline analytics export', connected: true, icon: Database },
  ]);

  const toggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(item => item.id === id ? { ...item, connected: !item.connected } : item));
  };

  const handleSave = () => {
    setSavedSettings(true);
    setTimeout(() => setSavedSettings(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          Platform Settings & Integrations
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure AI sensitivity thresholds, sales rep defaults, and enterprise CRM connectors.
        </p>
      </div>

      {/* Rep Profile Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
          <User className="w-4 h-4 text-brand-600" />
          Active Sales Representative Profile
        </h3>

        <div className="flex items-center gap-4">
          <img src={currentRep.avatar} alt={currentRep.name} className="h-16 w-16 rounded-2xl object-cover ring-2 ring-slate-100" />
          <div className="space-y-1">
            <h4 className="font-bold text-slate-900 text-sm">{currentRep.name}</h4>
            <p className="text-xs text-slate-500">{currentRep.role} • {currentRep.email}</p>
            <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
              <span>Active Pipeline: <strong className="text-slate-900">${(currentRep.pipelineValue / 1000).toFixed(0)}K</strong></span>
              <span>•</span>
              <span>Follow-Up SLA Rate: <strong className="text-emerald-600">{currentRep.followUpRate}%</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Intelligence Sensitivity Tuning */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sliders className="w-4 h-4 text-brand-600" />
          AI Scoring & Coldness Sensitivity Engine
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800">
              Inactivity Decay Threshold: <span className="text-brand-600 font-mono">{inactivityDays} Days</span>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={inactivityDays}
              onChange={(e) => setInactivityDays(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
            />
            <p className="text-[11px] text-slate-400">
              Leads with no touchpoints exceeding this threshold are flagged as "At Risk of Going Cold".
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800">
              High-Value Deal Escalation Gate: <span className="text-brand-600 font-mono">${(highValueThreshold / 1000).toFixed(0)}K</span>
            </label>
            <input
              type="range"
              min={10000}
              max={150000}
              step={5000}
              value={highValueThreshold}
              onChange={(e) => setHighValueThreshold(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
            />
            <p className="text-[11px] text-slate-400">
              Deals above this value receive Critical urgency priority upon missed commitments.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={autoEscalate}
              onChange={(e) => setAutoEscalate(e.target.checked)}
              className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 h-4 w-4"
            />
            <span className="text-xs font-semibold text-slate-800">
              Auto-escalate missed commitments to top of Follow-Up Queue immediately
            </span>
          </label>
        </div>
      </div>

      {/* Optional Custom API Key */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
          <Key className="w-4 h-4 text-brand-600" />
          Custom LLM Inference Provider (Optional)
        </h3>
        <p className="text-xs text-slate-500">
          FollowUpAI operates with a built-in deterministic heuristic multi-agent engine. You may optionally plug in your own OpenAI or Gemini API key for live external completions.
        </p>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">OpenAI / Gemini API Key</label>
          <input
            type="password"
            placeholder="sk-proj-..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-2.5 text-xs font-mono text-slate-800 focus:border-brand-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Enterprise Connectors & Integrations */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
          <Link2 className="w-4 h-4 text-brand-600" />
          Enterprise CRM & Communication Connectors
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {integrations.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">{item.name}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{item.desc}</p>
                </div>
              </div>

              <button
                onClick={() => toggleIntegration(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  item.connected
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {item.connected ? 'Connected' : 'Connect'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={resetToDefaultData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Application Data
        </button>

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-6 py-2.5 text-xs font-bold text-white shadow-md transition"
        >
          {savedSettings ? <Check className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
          {savedSettings ? 'Settings Saved!' : 'Save Configuration'}
        </button>
      </div>
    </div>
  );
};
