import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChannelBadge } from '../common/Badge';
import { formatDate } from '../../utils/formatters';
import { 
  SendHorizontal, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Check, 
  Layers, 
  ExternalLink,
  Trash2
} from 'lucide-react';

export const MessagesHubView: React.FC = () => {
  const { drafts, sendMessage, navigate } = useApp();
  const [tab, setTab] = useState<'sent' | 'drafts'>('drafts');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = drafts.filter((d) => (tab === 'sent' ? d.status === 'sent' : d.status === 'draft'));

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Follow-Up Messages & Drafts Hub
            <span className="rounded-full bg-brand-100 text-brand-700 px-2.5 py-0.5 text-xs font-extrabold">
              {drafts.length} Messages
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your AI-crafted follow-ups, saved templates, and outbox delivery logs.
          </p>
        </div>

        <button
          onClick={() => navigate('generator')}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition"
        >
          <SendHorizontal className="w-3.5 h-3.5" />
          Compose New Message
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setTab('drafts')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition ${
            tab === 'drafts'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Saved Drafts ({drafts.filter(d => d.status === 'draft').length})</span>
        </button>

        <button
          onClick={() => setTab('sent')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition ${
            tab === 'sent'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Delivered Outbox ({drafts.filter(d => d.status === 'sent').length})</span>
        </button>
      </div>

      {/* Grid of Messages */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-400">
            <Layers className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="font-semibold text-slate-700">No {tab} messages found</p>
            <p className="text-xs text-slate-400 mt-1">Generated follow-ups will appear here.</p>
          </div>
        ) : (
          filtered.map((msg) => (
            <div key={msg.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <ChannelBadge channel={msg.channel} />
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    {msg.tone} Tone
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs font-bold text-slate-900">
                    To: {msg.prospectName} ({msg.company})
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <span>{formatDate(msg.generatedAt)}</span>
                  {msg.status === 'sent' && (
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Delivered
                    </span>
                  )}
                </div>
              </div>

              {msg.subject && (
                <div className="text-xs font-bold text-slate-900">
                  <span className="text-slate-400 font-normal">Subject: </span>
                  {msg.subject}
                </div>
              )}

              <div className="rounded-xl bg-slate-50 p-4 text-xs font-sans text-slate-800 leading-relaxed whitespace-pre-wrap border border-slate-100">
                {msg.body}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div className="text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-600">Goal:</span> {msg.objective}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(msg.id, msg.body)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === msg.id ? 'Copied' : 'Copy'}
                  </button>

                  {msg.status === 'draft' && (
                    <button
                      onClick={() => sendMessage(msg)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 px-4 py-1.5 text-xs font-bold text-white shadow-sm transition"
                    >
                      <SendHorizontal className="w-3.5 h-3.5" />
                      Send & Mark Follow-Up Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
