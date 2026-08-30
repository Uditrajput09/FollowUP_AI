import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ArrowRight, AlertTriangle, TrendingUp, DollarSign, ChevronLeft, ChevronRight } from 'lucide-react';

export const AIInsightTicker: React.FC = () => {
  const { insights, navigate } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!insights || insights.length === 0) return null;

  const current = insights[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % insights.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + insights.length) % insights.length);
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'urgent':
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0" />;
      case 'trend':
      case 'positive':
        return <TrendingUp className="h-4 w-4 text-emerald-500 flex-shrink-0" />;
      case 'revenue':
        return <DollarSign className="h-4 w-4 text-brand-500 flex-shrink-0" />;
      default:
        return <Sparkles className="h-4 w-4 text-brand-500 flex-shrink-0" />;
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-brand-200/80 bg-gradient-to-r from-brand-900 via-slate-900 to-slate-950 p-4 text-white shadow-lg">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/15 blur-2xl pointer-events-none" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/20 text-brand-300 ring-1 ring-brand-400/30">
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-300">
                AI Sales Intelligence Engine
              </span>
              <span className="inline-block h-1 w-1 rounded-full bg-slate-400" />
              <span className="text-xs font-semibold text-slate-200">{current.title}</span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5 max-w-2xl leading-relaxed">
              {current.text}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end md:self-auto">
          {current.metricHighlight && (
            <span className="hidden sm:inline-flex items-center rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold text-brand-200 backdrop-blur-sm">
              {current.metricHighlight}
            </span>
          )}

          {current.actionLabel && current.actionTarget && (
            <button
              onClick={() => navigate(current.actionTarget as any)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-400 transition-colors"
            >
              {current.actionLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}

          <div className="flex items-center gap-1 border-l border-slate-700 pl-3">
            <button
              onClick={handlePrev}
              className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition"
              title="Previous insight"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="text-[11px] font-mono text-slate-400">
              {currentIndex + 1}/{insights.length}
            </span>
            <button
              onClick={handleNext}
              className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition"
              title="Next insight"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
