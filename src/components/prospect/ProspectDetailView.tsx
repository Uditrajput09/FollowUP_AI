import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CommitmentsTracker } from './CommitmentsTracker';
import { PriorityBadge, RiskBadge, ChannelBadge } from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { AIAgentService } from '../../services/aiAgentService';
import { ChannelType, ToneOption } from '../../types';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Building2, 
  User, 
  DollarSign, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Flame, 
  Clock, 
  SendHorizontal, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Check, 
  Copy, 
  RefreshCw,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const ProspectDetailView: React.FC = () => {
  const { 
    selectedProspectId, 
    prospects, 
    conversations, 
    followUps, 
    navigate, 
    openQuickSend, 
    currentRep,
    sendMessage 
  } = useApp();

  const prospect = prospects.find(p => p.id === selectedProspectId) || prospects[0];
  const prospectConversations = conversations.filter(c => c.prospectId === prospect.id);
  const activeFollowUp = followUps.find(f => f.prospectId === prospect.id && f.status !== 'Completed');

  // Inline Message Drafter state
  const [channel, setChannel] = useState<ChannelType>('Email');
  const [tone, setTone] = useState<ToneOption>('Professional');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Initialize draft
  React.useEffect(() => {
    if (prospect) {
      generateDraft(channel, tone);
    }
  }, [prospect]);

  const generateDraft = (c: ChannelType, t: ToneOption) => {
    setIsGenerating(true);
    setTimeout(() => {
      const generated = AIAgentService.generateMessage({
        prospect,
        channel: c,
        tone: t,
        repName: currentRep.name
      });
      setDraftSubject(generated.subject);
      setDraftBody(generated.body);
      setIsGenerating(false);
    }, 200);
  };

  const handleSendDraft = () => {
    sendMessage({
      id: `msg_${Date.now()}`,
      prospectId: prospect.id,
      prospectName: prospect.name,
      company: prospect.company,
      channel,
      tone,
      subject: draftSubject,
      body: draftBody,
      objective: activeFollowUp?.recommendedAction || 'Execute next step follow-up',
      contextUsed: prospect.aiSummary,
      generatedAt: new Date().toISOString(),
      status: 'sent',
      sentAt: new Date().toISOString()
    });
  };

  const handleCopyDraft = () => {
    const full = channel === 'Email' ? `Subject: ${draftSubject}\n\n${draftBody}` : draftBody;
    navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Back Button & Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('prospects')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Prospects Directory
        </button>

        <div className="flex items-center gap-2">
          {activeFollowUp && (
            <button
              onClick={() => openQuickSend(activeFollowUp)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition"
            >
              <SendHorizontal className="w-3.5 h-3.5" />
              Quick Action Studio
            </button>
          )}
        </div>
      </div>

      {/* Prospect Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <img
              src={prospect.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={prospect.name}
              className="h-16 w-16 rounded-2xl object-cover ring-2 ring-slate-100 shadow-sm"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl font-extrabold text-slate-900">{prospect.name}</h1>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                  {prospect.stage} Stage
                </span>
                <RiskBadge riskLevel={prospect.riskLevel} riskScore={prospect.riskOfColdness} />
              </div>
              <p className="text-xs text-slate-500 font-medium flex items-center gap-2">
                <span>{prospect.position}</span>
                <span>•</span>
                <strong className="text-slate-700">{prospect.company}</strong>
                <span>•</span>
                <span>Owner: <strong className="text-brand-600">{prospect.ownerName}</strong></span>
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {prospect.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {prospect.phone}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Last contact: {prospect.daysInactive} days ago ({formatDate(prospect.lastContactDate)})
                </span>
              </div>
            </div>
          </div>

          {/* Deal Sizing & Lead Score Badge */}
          <div className="flex items-center gap-4 self-start lg:self-auto bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Opportunity Value</span>
              <div className="text-2xl font-extrabold text-slate-900 font-mono">
                {formatCurrency(prospect.dealValue)}
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div className="text-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">AI Lead Score</span>
              <div className="flex items-center justify-center gap-1">
                <span className={`text-2xl font-extrabold ${prospect.leadScore >= 90 ? 'text-brand-600' : 'text-slate-800'}`}>
                  {prospect.leadScore}
                </span>
                <span className="text-xs text-slate-400 font-medium">/100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mt-4 pt-4 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-400 mr-1">Tags:</span>
          {prospect.tags.map((t, idx) => (
            <span key={idx} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* 3 AI Intelligence Gauges & Summary Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Buying Intent Gauge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            <span>Buying Intent</span>
            <span className="text-emerald-600 font-extrabold">
              {prospect.intentScore >= 80 ? 'High' : prospect.intentScore >= 60 ? 'Medium' : 'Low'} — {prospect.intentScore}%
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                prospect.intentScore >= 80 ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              style={{ width: `${prospect.intentScore}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2 leading-snug">
            Strong commercial interest expressed with confirmed executive budget review.
          </p>
        </div>

        {/* Engagement Level */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            <span>Engagement Level</span>
            <span className="text-brand-600 font-extrabold">{prospect.engagementLevel}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-2.5">
            <div className="bg-brand-500 rounded-full h-full" />
            <div className={`rounded-full h-full ${prospect.engagementLevel === 'Strong' || prospect.engagementLevel === 'Moderate' ? 'bg-brand-500' : 'bg-slate-200'}`} />
            <div className={`rounded-full h-full ${prospect.engagementLevel === 'Strong' ? 'bg-brand-500' : 'bg-slate-200'}`} />
          </div>
          <p className="text-xs text-slate-500 mt-2 leading-snug">
            Responsive communication with 28-min discovery call completed.
          </p>
        </div>

        {/* Coldness Risk Gauge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            <span>Risk of Going Cold</span>
            <span className={`font-extrabold ${prospect.riskOfColdness >= 70 ? 'text-rose-600' : 'text-slate-700'}`}>
              {prospect.riskLevel} — {prospect.riskOfColdness}%
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                prospect.riskOfColdness >= 70 ? 'bg-rose-500' : prospect.riskOfColdness >= 45 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${prospect.riskOfColdness}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2 leading-snug">
            {prospect.riskOfColdness >= 70 
              ? 'Elevated risk due to missed proposal commitment deadline.' 
              : 'Standard risk profile within healthy sales SLAs.'}
          </p>
        </div>
      </div>

      {/* AI Summary Banner */}
      <div className="rounded-2xl border border-brand-200/80 bg-brand-50/40 p-5 shadow-card">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white flex-shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-brand-900 mb-1">AI Executive Deal Summary</h3>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {prospect.aiSummary}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Columns: Requirements, Pain Points, Objections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Key Requirements */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-900 pb-2 border-b border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Key Requirements</span>
          </div>
          <ul className="space-y-2">
            {prospect.keyRequirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pain Points */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-900 pb-2 border-b border-slate-100">
            <Flame className="w-4 h-4 text-rose-600" />
            <span>Customer Pain Points</span>
          </div>
          <ul className="space-y-2">
            {prospect.painPoints.map((pain, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                <span>{pain}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Objections */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-900 pb-2 border-b border-slate-100">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>Identified Objections</span>
          </div>
          <ul className="space-y-2">
            {prospect.objections.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Commitments & Promises Tracker */}
      <CommitmentsTracker commitments={prospect.commitments} />

      {/* Interaction Timeline & Conversation Transcripts */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">Interaction History & Analyzed Transcripts</h3>
            <p className="text-xs text-slate-500">Chronological history of recorded calls, emails, and meetings.</p>
          </div>
          <button
            onClick={() => navigate('conversations', prospect.id)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700"
          >
            Open in Conversation AI Hub
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {prospectConversations.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-3">No recorded transcripts for this prospect yet.</p>
          ) : (
            prospectConversations.map((conv) => (
              <div key={conv.id} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-800 uppercase">
                      {conv.type}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900">{conv.title}</h4>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                    <span>{formatDate(conv.date)}</span>
                    <span>•</span>
                    <span>{conv.durationOrLength}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-900 text-slate-200 p-3 text-[11px] font-mono leading-relaxed max-h-48 overflow-y-auto">
                  <pre className="whitespace-pre-wrap">{conv.rawTranscript}</pre>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Embedded Follow-Up Message Studio for this Prospect */}
      <div className="rounded-2xl border border-brand-200/80 bg-white p-5 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Personalized Message Composer</h3>
              <p className="text-xs text-slate-500">
                AI crafts contextual follow-up messages addressing {prospect.name}'s specific requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Channel & Tone Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Communication Channel</label>
            <div className="flex rounded-lg bg-slate-100 p-1 gap-1">
              {(['Email', 'LinkedIn', 'SMS', 'Call Script'] as ChannelType[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setChannel(c);
                    generateDraft(c, tone);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition ${
                    channel === c ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Tone</label>
            <div className="flex rounded-lg bg-slate-100 p-1 gap-1">
              {(['Professional', 'Friendly', 'Concise', 'Persuasive'] as ToneOption[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTone(t);
                    generateDraft(channel, t);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition ${
                    tone === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Subject (Email) */}
        {channel === 'Email' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              value={draftSubject}
              onChange={(e) => setDraftSubject(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>
        )}

        {/* Body */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Message Preview</label>
          <textarea
            rows={8}
            value={draftBody}
            onChange={(e) => setDraftBody(e.target.value)}
            className="w-full rounded-lg border border-slate-200 p-3 text-xs leading-relaxed text-slate-800 bg-slate-50/50 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => generateDraft(channel, tone)}
              disabled={isGenerating}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              Regenerate
            </button>
            <button
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <button
            onClick={handleSendDraft}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 hover:bg-brand-500 px-5 py-2 text-xs font-bold text-white shadow-md transition transform active:scale-95"
          >
            <SendHorizontal className="w-4 h-4" />
            Send Follow-Up & Mark Fulfilled
          </button>
        </div>
      </div>
    </div>
  );
};
