import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { AIAgentService } from '../../services/aiAgentService';
import { ChannelType, ToneOption, GeneratedMessage } from '../../types';
import { PriorityBadge, ChannelBadge } from '../common/Badge';
import { formatCurrency } from '../../utils/formatters';
import { 
  Sparkles, 
  SendHorizontal, 
  Copy, 
  Check, 
  RefreshCw, 
  Save, 
  Mail, 
  MessageSquare, 
  PhoneCall, 
  Clock, 
  Flame, 
  User, 
  Building2, 
  AlertCircle 
} from 'lucide-react';

export const MessageGeneratorView: React.FC = () => {
  const { 
    prospects, 
    selectedProspectId, 
    currentRep, 
    saveDraft, 
    sendMessage, 
    followUps,
    navigate 
  } = useApp();

  const [selectedProspect, setSelectedProspect] = useState<string>(
    selectedProspectId || prospects[0]?.id || ''
  );

  const [channel, setChannel] = useState<ChannelType>('Email');
  const [tone, setTone] = useState<ToneOption>('Professional');
  const [objective, setObjective] = useState<string>('Send proposal and handle implementation timeline');
  const [customContext, setCustomContext] = useState<string>('');

  const [subject, setSubject] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const activeProspect = prospects.find(p => p.id === selectedProspect) || prospects[0];
  const matchingFollowUp = followUps.find(f => f.prospectId === activeProspect?.id && f.status !== 'Completed');

  const handleGenerate = (c: ChannelType = channel, t: ToneOption = tone) => {
    if (!activeProspect) return;
    setIsGenerating(true);
    setTimeout(() => {
      const generated = AIAgentService.generateMessage({
        prospect: activeProspect,
        channel: c,
        tone: t,
        objective,
        customContext: customContext.trim() ? customContext : undefined,
        repName: currentRep.name
      });
      setSubject(generated.subject);
      setBody(generated.body);
      setIsGenerating(false);
    }, 250);
  };

  useEffect(() => {
    if (activeProspect) {
      if (matchingFollowUp) {
        setObjective(matchingFollowUp.recommendedAction);
      }
      handleGenerate(channel, tone);
    }
  }, [selectedProspect]);

  const handleCopy = () => {
    const textToCopy = channel === 'Email' ? `Subject: ${subject}\n\n${body}` : body;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveDraft = () => {
    if (!activeProspect) return;
    const draft: GeneratedMessage = {
      id: `draft_${Date.now()}`,
      prospectId: activeProspect.id,
      prospectName: activeProspect.name,
      company: activeProspect.company,
      channel,
      tone,
      subject,
      body,
      objective,
      contextUsed: activeProspect.aiSummary,
      generatedAt: new Date().toISOString(),
      status: 'draft'
    };
    saveDraft(draft);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleSend = () => {
    if (!activeProspect) return;
    const msg: GeneratedMessage = {
      id: `msg_${Date.now()}`,
      prospectId: activeProspect.id,
      prospectName: activeProspect.name,
      company: activeProspect.company,
      channel,
      tone,
      subject,
      body,
      objective,
      contextUsed: activeProspect.aiSummary,
      generatedAt: new Date().toISOString(),
      status: 'sent',
      sentAt: new Date().toISOString()
    };
    sendMessage(msg);
    navigate('queue');
  };

  if (!activeProspect) return null;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            AI Follow-Up Message Studio
            <span className="rounded-full bg-brand-100 text-brand-700 px-2.5 py-0.5 text-xs font-extrabold">
              Personalized Copy
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Generates high-converting multi-channel copy using real conversational context, commitments, and objections.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4">
            <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              Generation Parameters
            </h3>

            {/* Target Prospect Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Target Prospect</label>
              <select
                value={selectedProspect}
                onChange={(e) => setSelectedProspect(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-2 text-xs font-semibold text-slate-800 bg-white focus:border-brand-500 focus:outline-none"
              >
                {prospects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.company} ({formatCurrency(p.dealValue)}) {p.riskLevel === 'Critical' ? '🔥 CRITICAL' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Target Prospect Context Pill Card */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{activeProspect.name}</span>
                <span className="font-bold font-mono text-slate-700">{formatCurrency(activeProspect.dealValue)}</span>
              </div>
              <p className="text-[11px] text-slate-500">{activeProspect.company} • {activeProspect.position}</p>
              <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-600">
                <span className="font-semibold text-slate-800">Key Focus:</span> {activeProspect.keyRequirements[0]}
              </div>
            </div>

            {/* Communication Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Channel Type</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'Email', label: 'Email', icon: Mail },
                  { id: 'LinkedIn', label: 'LinkedIn', isLinkedIn: true },
                  { id: 'SMS', label: 'SMS', icon: MessageSquare },
                  { id: 'Call Script', label: 'Call Script', icon: PhoneCall },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setChannel(c.id as ChannelType);
                      handleGenerate(c.id as ChannelType, tone);
                    }}
                    className={`flex items-center gap-2 rounded-xl p-2.5 text-xs font-semibold border transition ${
                      channel === c.id
                        ? 'bg-brand-50 border-brand-500 text-brand-700 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {c.isLinkedIn ? (
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34m1.39 9.74v-8.37H5.07v8.37h2.78z"/></svg>
                    ) : (
                      c.icon && <c.icon className="w-3.5 h-3.5" />
                    )}
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tone Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tone of Voice</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Professional', 'Friendly', 'Concise', 'Persuasive'] as ToneOption[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTone(t);
                      handleGenerate(channel, t);
                    }}
                    className={`py-2 px-3 text-xs font-semibold rounded-xl border text-center transition ${
                      tone === t
                        ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Objective */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Follow-Up Goal / Objective</label>
              <input
                type="text"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-2 text-xs text-slate-800"
              />
            </div>

            {/* Custom Context / Token Injection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Custom Postscript / Special Offer <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Free sandbox access until end of Q3"
                value={customContext}
                onChange={(e) => setCustomContext(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-2 text-xs text-slate-800"
              />
            </div>

            <button
              onClick={() => handleGenerate(channel, tone)}
              disabled={isGenerating}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 py-2.5 text-xs font-bold text-white shadow-md transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              {isGenerating ? 'Synthesizing Follow-Up...' : 'Generate Personalized Message'}
            </button>
          </div>
        </div>

        {/* Right Output Editor */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-brand-100 px-2 py-0.5 text-xs font-bold text-brand-800">
                    {channel}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                    {tone} Tone
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>

                  <button
                    onClick={handleSaveDraft}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Save className="w-3.5 h-3.5" />}
                    {savedSuccess ? 'Saved' : 'Save Draft'}
                  </button>
                </div>
              </div>

              {/* Subject Line (if email) */}
              {channel === 'Email' && (
                <div className="mt-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-brand-500 focus:outline-none"
                  />
                </div>
              )}

              {/* Body */}
              <div className="mt-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {channel === 'Call Script' ? 'Call Script & Objection Handling Playbook' : 'Personalized Content'}
                </label>
                <textarea
                  rows={14}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className={`w-full rounded-xl border border-slate-200 p-4 text-xs leading-relaxed text-slate-800 focus:border-brand-500 focus:outline-none ${
                    channel === 'Call Script' ? 'bg-slate-900 text-slate-100 font-mono text-[11px]' : 'bg-slate-50/40'
                  }`}
                />
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">
                Sent messages automatically log to CRM and lower lead coldness risk.
              </span>

              <button
                onClick={handleSend}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-6 py-2.5 text-xs font-bold text-white shadow-md transition transform active:scale-95"
              >
                <SendHorizontal className="w-4 h-4" />
                Send & Complete Follow-Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
