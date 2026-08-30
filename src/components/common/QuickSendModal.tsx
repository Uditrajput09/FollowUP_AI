import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { AIAgentService } from '../../services/aiAgentService';
import { ChannelType, ToneOption, GeneratedMessage } from '../../types';
import { PriorityBadge } from './Badge';
import { formatCurrency } from '../../utils/formatters';
import { 
  X, 
  Send, 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw, 
  Mail, 
  MessageSquare, 
  PhoneCall, 
  Clock 
} from 'lucide-react';

export const QuickSendModal: React.FC = () => {
  const { 
    quickSendModalOpen, 
    quickSendTarget, 
    closeQuickSend, 
    sendMessage, 
    prospects,
    currentRep 
  } = useApp();

  const [channel, setChannel] = useState<ChannelType>('Email');
  const [tone, setTone] = useState<ToneOption>('Professional');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const prospect = prospects.find(p => p.id === quickSendTarget?.prospectId);

  useEffect(() => {
    if (quickSendTarget && prospect) {
      setChannel(quickSendTarget.channelSuggested || 'Email');
      generateDraft(quickSendTarget.channelSuggested || 'Email', 'Professional');
    }
  }, [quickSendTarget]);

  const generateDraft = (c: ChannelType, t: ToneOption) => {
    if (!prospect) return;
    setIsGenerating(true);
    setTimeout(() => {
      const generated = AIAgentService.generateMessage({
        prospect,
        channel: c,
        tone: t,
        repName: currentRep.name
      });
      setSubject(generated.subject);
      setBody(generated.body);
      setIsGenerating(false);
    }, 250);
  };

  const handleChannelChange = (newChannel: ChannelType) => {
    setChannel(newChannel);
    generateDraft(newChannel, tone);
  };

  const handleToneChange = (newTone: ToneOption) => {
    setTone(newTone);
    generateDraft(channel, newTone);
  };

  const handleCopy = () => {
    const fullText = channel === 'Email' ? `Subject: ${subject}\n\n${body}` : body;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    if (!prospect || !quickSendTarget) return;
    const msg: GeneratedMessage = {
      id: `msg_${Date.now()}`,
      prospectId: prospect.id,
      prospectName: prospect.name,
      company: prospect.company,
      channel,
      tone,
      subject,
      body,
      objective: quickSendTarget.recommendedAction,
      contextUsed: prospect.aiSummary,
      generatedAt: new Date().toISOString(),
      status: 'sent',
      sentAt: new Date().toISOString()
    };
    sendMessage(msg);
  };

  if (!quickSendModalOpen || !quickSendTarget || !prospect) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">AI Follow-Up Message Studio</h3>
                <PriorityBadge priority={quickSendTarget.priority} />
              </div>
              <p className="text-xs text-slate-500">
                To: <span className="font-semibold text-slate-700">{prospect.name}</span> ({prospect.position}) at <span className="font-semibold text-slate-700">{prospect.company}</span> • Deal: <span className="font-semibold text-slate-900">{formatCurrency(prospect.dealValue)}</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => closeQuickSend()}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* AI Action Context Box */}
        <div className="bg-brand-50/60 border-b border-brand-100 px-6 py-3">
          <div className="flex items-start gap-2.5">
            <div className="p-1 rounded bg-brand-100 text-brand-700 mt-0.5">
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-brand-900">Next Best Action: </span>
              <span className="text-brand-800 font-medium">{quickSendTarget.recommendedAction}</span>
              <p className="text-brand-600/90 text-[11px] mt-0.5">
                <span className="font-semibold">Why AI recommends:</span> {quickSendTarget.whyRecommended}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body & Controls */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {/* Channel and Tone selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-2 border-b border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Communication Channel</label>
              <div className="flex rounded-lg bg-slate-100 p-1 gap-1">
                {(['Email', 'LinkedIn', 'SMS', 'Call Script'] as ChannelType[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleChannelChange(c)}
                    className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-all flex items-center justify-center gap-1.5 ${
                      channel === c
                        ? 'bg-white text-brand-700 shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {c === 'Email' && <Mail className="w-3 h-3" />}
                    {c === 'LinkedIn' && <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34m1.39 9.74v-8.37H5.07v8.37h2.78z"/></svg>}
                    {c === 'SMS' && <MessageSquare className="w-3 h-3" />}
                    {c === 'Call Script' && <PhoneCall className="w-3 h-3" />}
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tone of Voice</label>
              <div className="flex rounded-lg bg-slate-100 p-1 gap-1">
                {(['Professional', 'Friendly', 'Concise', 'Persuasive'] as ToneOption[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleToneChange(t)}
                    className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-all ${
                      tone === t
                        ? 'bg-white text-slate-900 shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Subject Line (if Email) */}
          {channel === 'Email' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Subject Line</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          )}

          {/* Message Body */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700">
                {channel === 'Call Script' ? 'Interactive Talking Points & Call Script' : 'Personalized Message'}
              </label>
              <span className="text-[11px] text-slate-400 font-medium">
                {isGenerating ? 'AI is drafting...' : 'Directly editable'}
              </span>
            </div>
            <textarea
              rows={channel === 'SMS' ? 4 : 8}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className={`w-full rounded-lg border border-slate-200 p-3.5 text-xs leading-relaxed text-slate-800 font-sans focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 ${
                channel === 'Call Script' ? 'font-mono text-[11px] bg-slate-900 text-slate-100' : 'bg-slate-50/50'
              }`}
            />
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4 bg-slate-50">
          <div className="flex items-center gap-2">
            <button
              onClick={() => generateDraft(channel, tone)}
              disabled={isGenerating}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              Regenerate
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={closeQuickSend}
              className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSend}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2 text-xs font-bold text-white shadow-md hover:bg-brand-500 transition-all transform active:scale-95"
            >
              <Send className="h-4 w-4" />
              Send & Complete Follow-Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
