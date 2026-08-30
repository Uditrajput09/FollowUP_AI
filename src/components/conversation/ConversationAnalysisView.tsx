import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AIAgentService, AnalysisPipelineStep } from '../../services/aiAgentService';
import { ExtractedConversationIntelligence, Conversation, InteractionType } from '../../types';
import { formatDate } from '../../utils/formatters';
import { 
  Sparkles, 
  Play, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  SendHorizontal, 
  Clock, 
  HelpCircle, 
  Flame, 
  Check, 
  RefreshCw,
  Layers,
  ArrowRight
} from 'lucide-react';

export const ConversationAnalysisView: React.FC = () => {
  const { conversations, addConversation, navigate, selectedProspectId, prospects } = useApp();

  const [selectedConvId, setSelectedConvId] = useState<string>(
    conversations.find(c => c.prospectId === selectedProspectId)?.id || conversations[0]?.id || ''
  );

  const [customMode, setCustomMode] = useState<boolean>(false);
  const [customType, setCustomType] = useState<InteractionType>('call');
  const [customTitle, setCustomTitle] = useState('');
  const [customProspectName, setCustomProspectName] = useState('');
  const [customCompany, setCustomCompany] = useState('');
  const [customTranscript, setCustomTranscript] = useState('');

  const [pipelineSteps, setPipelineSteps] = useState<AnalysisPipelineStep[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analyzedResult, setAnalyzedResult] = useState<ExtractedConversationIntelligence | null>(null);

  const activeConv = conversations.find(c => c.id === selectedConvId);

  const handleRunAnalysis = async (textToAnalyze: string, pName: string, pCompany: string) => {
    setIsAnalyzing(true);
    setPipelineSteps([]);
    setAnalyzedResult(null);

    const stepsLog: AnalysisPipelineStep[] = [];

    const result = await AIAgentService.analyzeConversation(
      textToAnalyze,
      { name: pName, company: pCompany },
      (step) => {
        stepsLog.push(step);
        setPipelineSteps([...stepsLog]);
      }
    );

    setAnalyzedResult(result);
    setIsAnalyzing(false);
  };

  const handleSaveCustomConversation = () => {
    if (!analyzedResult || !customTranscript.trim()) return;

    const newConv: Conversation = {
      id: `conv_${Date.now()}`,
      prospectId: `prospect_${Date.now()}`,
      prospectName: customProspectName || 'New Prospect',
      company: customCompany || 'New Enterprise',
      title: customTitle || `${customType.toUpperCase()} Conversation`,
      type: customType,
      date: new Date().toISOString().split('T')[0],
      durationOrLength: customType === 'call' ? '20 minutes' : 'Thread',
      rawTranscript: customTranscript,
      extractedData: analyzedResult,
      isProcessed: true,
    };

    addConversation(newConv);
    setCustomMode(false);
    setSelectedConvId(newConv.id);
  };

  const currentExtracted = customMode ? analyzedResult : activeConv?.extractedData;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Conversation Intelligence Hub
            <span className="rounded-full bg-brand-100 text-brand-700 px-2.5 py-0.5 text-xs font-extrabold">
              Multi-Agent AI
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload or select sales conversations. FollowUpAI extracts intent, sentiment, pain points, and commitments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setCustomMode(!customMode);
              setAnalyzedResult(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition shadow-sm ${
              customMode
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            {customMode ? 'Switch to Demo Presets' : '+ Test Custom Transcript'}
          </button>
        </div>
      </div>

      {/* Preset Selector or Custom Form */}
      {!customMode ? (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => {
                setSelectedConvId(conv.id);
                setAnalyzedResult(null);
              }}
              className={`flex items-center gap-2.5 rounded-xl p-3 text-left border transition-all flex-shrink-0 w-72 ${
                selectedConvId === conv.id
                  ? 'bg-white border-brand-500 shadow-md ring-1 ring-brand-500/30'
                  : 'bg-slate-50/80 border-slate-200 hover:bg-white text-slate-600'
              }`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600 font-bold text-xs flex-shrink-0">
                {conv.type.toUpperCase().slice(0, 3)}
              </div>
              <div className="overflow-hidden">
                <div className="font-bold text-xs text-slate-900 truncate">{conv.title}</div>
                <div className="text-[11px] text-slate-500 truncate">{conv.prospectName} • {conv.company}</div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-brand-200 bg-white p-5 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Ingest New Sales Interaction</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Interaction Type</label>
              <select
                value={customType}
                onChange={(e) => setCustomType(e.target.value as any)}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-800"
              >
                <option value="call">Phone / Zoom Call</option>
                <option value="email">Email Thread</option>
                <option value="meeting">Executive Meeting Notes</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Prospect Name</label>
              <input
                type="text"
                placeholder="e.g. Sarah Johnson"
                value={customProspectName}
                onChange={(e) => setCustomProspectName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
              <input
                type="text"
                placeholder="e.g. Acme Corp"
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Raw Transcript / Notes / Email Body</label>
            <textarea
              rows={6}
              placeholder="Paste sales conversation transcript, email body, or meeting notes here..."
              value={customTranscript}
              onChange={(e) => setCustomTranscript(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-3 text-xs font-mono text-slate-800 focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => handleRunAnalysis(customTranscript, customProspectName, customCompany)}
              disabled={isAnalyzing || !customTranscript.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              {isAnalyzing ? 'Running AI Agent Pipeline...' : 'Run Multi-Agent Analysis'}
            </button>
          </div>
        </div>
      )}

      {/* Live Agent Reasoning Pipeline Stream (during execution) */}
      {isAnalyzing && (
        <div className="rounded-2xl border border-brand-200 bg-slate-900 text-white p-5 shadow-xl space-y-3 animate-pulse">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-300">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>AI Multi-Agent Pipeline Processing...</span>
          </div>
          <div className="space-y-2 font-mono text-xs text-slate-300">
            {pipelineSteps.map((s, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-brand-400 font-bold">[{s.agentName}]:</span>
                <span>{s.action}</span>
                {s.outputSnippet && <span className="text-emerald-400">({s.outputSnippet})</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Analysis Display */}
      {activeConv && !customMode && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Raw Transcript */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{activeConv.title}</h3>
                  <p className="text-[11px] text-slate-500 font-mono">
                    {formatDate(activeConv.date)} • {activeConv.durationOrLength}
                  </p>
                </div>
                <span className="rounded bg-brand-50 text-brand-700 px-2 py-0.5 text-xs font-bold uppercase">
                  {activeConv.type}
                </span>
              </div>

              <div className="mt-3 rounded-xl bg-slate-900 text-slate-200 p-4 text-xs font-mono leading-relaxed max-h-[500px] overflow-y-auto">
                <pre className="whitespace-pre-wrap">{activeConv.rawTranscript}</pre>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => handleRunAnalysis(activeConv.rawTranscript, activeConv.prospectName, activeConv.company)}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
                  Re-run AI Analysis
                </button>

                <button
                  onClick={() => navigate('generator', activeConv.prospectId)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  Generate Follow-Up
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: AI Extracted Intelligence */}
          <div className="lg:col-span-7 space-y-4">
            {currentExtracted && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Extracted Sales Intelligence</h3>
                      <p className="text-xs text-slate-500">Confidence Score: <strong className="text-brand-600 font-mono">{currentExtracted.confidenceScore}%</strong></p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                      Intent: {currentExtracted.intent} ({currentExtracted.intentPercentage}%)
                    </span>
                    <span className="rounded-full bg-purple-100 text-purple-800 px-2.5 py-0.5 text-xs font-bold">
                      Sentiment: {currentExtracted.sentiment}
                    </span>
                    <span className="rounded-full bg-rose-100 text-rose-800 px-2.5 py-0.5 text-xs font-bold">
                      Urgency: {currentExtracted.urgency}
                    </span>
                  </div>
                </div>

                {/* AI Next Best Action Callout */}
                <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-4 space-y-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-800 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-600" /> Next Best Action Determined:
                  </span>
                  <h4 className="text-xs font-bold text-brand-950">
                    {currentExtracted.nextBestAction}
                  </h4>
                  <p className="text-xs text-brand-700 leading-relaxed font-medium">
                    {currentExtracted.reasoning}
                  </p>
                </div>

                {/* Extracted Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Pain Points */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <Flame className="w-3.5 h-3.5 text-rose-500" /> Pain Points Detected
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {currentExtracted.painPoints.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Requirements */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Requirements Extracted
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {currentExtracted.requirements.map((r, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Questions */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500" /> Unanswered Questions
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {currentExtracted.questions.map((q, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Objections */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> Objections & Risks
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {currentExtracted.objections.map((o, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Detected Commitments */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-600" /> Detected Commitments & Deadlines:
                  </span>
                  <div className="space-y-2">
                    {currentExtracted.commitments.map((com, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                        <div>
                          <strong className="text-slate-900">{com.speakerName} ({com.madeBy === 'sales_rep' ? 'Sales Rep' : 'Buyer'}): </strong>
                          <span className="text-slate-700">{com.description}</span>
                        </div>
                        <span className="font-mono text-slate-500 font-bold whitespace-nowrap ml-2">
                          Target: {formatDate(com.dueDate)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Custom Mode Analysis Result */}
      {customMode && analyzedResult && (
        <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-card space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-slate-900 text-sm">Analysis Complete & Verified</h3>
            </div>
            <button
              onClick={handleSaveCustomConversation}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition"
            >
              <Check className="w-4 h-4" />
              Save Interaction & Add to Priority Queue
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-900">Next Action:</span>
              <p className="text-xs text-slate-700 mt-1">{analyzedResult.nextBestAction}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-900">Urgency:</span>
              <p className="text-xs text-slate-700 mt-1">{analyzedResult.urgency} (Intent: {analyzedResult.intentPercentage}%)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
