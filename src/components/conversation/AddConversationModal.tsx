import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AIAgentService } from '../../services/aiAgentService';
import { Conversation, InteractionType } from '../../types';
import { 
  X, 
  Upload, 
  Sparkles, 
  Play, 
  FileText, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Calendar 
} from 'lucide-react';

interface AddConversationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddConversationModal: React.FC<AddConversationModalProps> = ({ isOpen, onClose }) => {
  const { addConversation, prospects } = useApp();

  const [type, setType] = useState<InteractionType>('call');
  const [prospectName, setProspectName] = useState('Sarah Johnson');
  const [company, setCompany] = useState('Acme Corp');
  const [title, setTitle] = useState('Executive Architecture & Pricing Alignment Call');
  const [transcript, setTranscript] = useState(
    `[00:00] Rep: Hi Sarah, thanks for hopping on.
[00:30] Prospect: Hi! We have 45 reps and our main headache is manual reporting taking 14 hrs/week and cold leads being forgotten. We need automated reporting and Salesforce/Snowflake sync.
[02:00] Rep: We can guarantee a 30-day rollout.
[03:15] Prospect: Great, send me a customized proposal by Friday and I'll review it with our CFO Monday morning!`
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!isOpen) return null;

  const handleRunAndSave = async () => {
    setIsAnalyzing(true);
    const extracted = await AIAgentService.analyzeConversation(transcript, {
      name: prospectName,
      company,
    });

    const matchingProspect = prospects.find(
      p => p.name.toLowerCase() === prospectName.toLowerCase() || p.company.toLowerCase() === company.toLowerCase()
    );

    const newConv: Conversation = {
      id: `conv_${Date.now()}`,
      prospectId: matchingProspect?.id || `prospect_${Date.now()}`,
      prospectName,
      company,
      title,
      type,
      date: new Date().toISOString().split('T')[0],
      durationOrLength: type === 'call' ? '25 minutes' : 'Email Thread',
      rawTranscript: transcript,
      extractedData: extracted,
      isProcessed: true,
    };

    addConversation(newConv);
    setIsAnalyzing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Upload className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Ingest Conversation</h3>
              <p className="text-[11px] text-slate-500">Upload or paste sales interaction for AI extraction</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          {/* Interaction Type */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1.5">Interaction Type</label>
            <div className="flex rounded-lg bg-slate-100 p-1 gap-1">
              {[
                { id: 'call', label: 'Call Transcript', icon: Phone },
                { id: 'email', label: 'Inbound Email', icon: Mail },
                { id: 'meeting', label: 'Meeting Notes', icon: Calendar },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setType(t.id as any)}
                  className={`flex-1 py-1.5 rounded-md font-semibold flex items-center justify-center gap-1.5 transition ${
                    type === t.id ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <t.icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Prospect Name</label>
              <input
                type="text"
                value={prospectName}
                onChange={(e) => setProspectName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Title / Meeting Subject</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Conversation Transcript / Notes</label>
            <textarea
              rows={6}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-2.5 text-xs font-mono text-slate-800 bg-slate-50/50"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3.5 bg-slate-50">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            onClick={handleRunAndSave}
            disabled={isAnalyzing || !transcript.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-5 py-2 text-xs font-bold text-white shadow-md transition disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {isAnalyzing ? 'Analyzing with Multi-Agent AI...' : 'Analyze & Add to Queue'}
          </button>
        </div>
      </div>
    </div>
  );
};
