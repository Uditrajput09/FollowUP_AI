import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Play, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Sparkles, 
  AlertCircle, 
  FileText, 
  Send 
} from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const { 
    demoScenarioActive, 
    demoStep, 
    startDemoScenario, 
    nextDemoStep, 
    resetDemoScenario 
  } = useApp();

  if (!demoScenarioActive) {
    return (
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-indigo-900/50 px-4 py-2.5 text-white">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-bold text-indigo-200">Interactive Demo Flow:</span>
            <span className="text-slate-300">
              Experience how FollowUpAI rescues a $45,000 deal with <strong className="text-white">Sarah Johnson (Acme Corp)</strong> after a missed commitment.
            </span>
          </div>
          <button
            onClick={startDemoScenario}
            className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 px-3.5 py-1.5 font-bold text-white shadow-sm transition-all transform active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Start Interactive Sarah @ Acme Demo
          </button>
        </div>
      </div>
    );
  }

  const getStepDetails = () => {
    switch (demoStep) {
      case 1:
        return {
          title: 'Step 1: Critical Overdue Detection',
          desc: 'Sales rep Alex promised Sarah a proposal by Friday. Friday passed without delivery. FollowUpAI calculated an 88% coldness risk and flagged this deal as Critical.',
          btnText: 'View Sarah\'s Prospect 360 Intelligence',
          icon: <AlertCircle className="w-4 h-4 text-rose-400" />
        };
      case 2:
        return {
          title: 'Step 2: Prospect 360 & Commitments Tracker',
          desc: 'Notice how the AI synthesized Sarah\'s buying intent (92%), 30-day requirement, and tracks the overdue commitment vs her scheduled CFO review.',
          btnText: 'Inspect Raw Conversation AI Analysis',
          icon: <FileText className="w-4 h-4 text-amber-400" />
        };
      case 3:
        return {
          title: 'Step 3: Multi-Agent Conversation Intelligence',
          desc: 'See how the 4 AI Agents parsed the call transcript, extracted the 45-seat requirement, and recommended sending the proposal immediately.',
          btnText: 'Generate Personalized Proposal Message',
          icon: <Sparkles className="w-4 h-4 text-brand-400" />
        };
      case 4:
        return {
          title: 'Step 4: AI Follow-Up Message Studio',
          desc: 'AI automatically drafted a tailored proposal email addressing Sarah\'s reporting pain points and proposing Monday 2pm for the CFO walkthrough.',
          btnText: 'Simulate Sending & Complete Follow-Up',
          icon: <Send className="w-4 h-4 text-emerald-400" />
        };
      case 5:
        return {
          title: 'Demo Complete: Deal Rescued!',
          desc: 'Proposal delivered! Sarah\'s coldness risk plummeted from 88% down to 15%, follow-up status updated to Completed, and revenue pipeline protected.',
          btnText: 'Restart Demo Flow',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        };
      default:
        return {
          title: 'Interactive Guided Tour',
          desc: 'Follow the steps to experience the complete sales intelligence pipeline.',
          btnText: 'Next Step',
          icon: <Sparkles className="w-4 h-4 text-brand-400" />
        };
    }
  };

  const currentStepInfo = getStepDetails();

  return (
    <div className="bg-gradient-to-r from-brand-950 via-slate-900 to-indigo-950 border-b border-brand-500/30 px-4 py-3 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/20 border border-brand-400/30 text-brand-300">
            {currentStepInfo.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-brand-500/30 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-300 border border-brand-400/20">
                Step {demoStep} of 5
              </span>
              <h4 className="text-xs font-bold text-white">{currentStepInfo.title}</h4>
            </div>
            <p className="text-xs text-slate-300 mt-0.5 max-w-2xl leading-snug">
              {currentStepInfo.desc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0 self-end md:self-auto">
          <button
            onClick={resetDemoScenario}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition"
            title="Exit demo tour"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Exit Tour
          </button>
          <button
            onClick={nextDemoStep}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-500 hover:bg-brand-400 px-4 py-1.5 text-xs font-bold text-white shadow-md transition-all transform active:scale-95"
          >
            {currentStepInfo.btnText}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
