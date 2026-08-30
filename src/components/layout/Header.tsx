import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { SALES_REPS } from '../../data/mockData';
import { 
  Search, 
  Bell, 
  Plus, 
  Calendar, 
  Clock, 
  ChevronDown, 
  RotateCcw, 
  Check, 
  Sparkles, 
  X,
  Flame,
  AlertCircle
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

interface HeaderProps {
  onOpenAddConversation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAddConversation }) => {
  const { 
    currentRep, 
    switchRep, 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead, 
    navigate,
    resetToDefaultData,
    searchQuery,
    setSearchQuery,
    prospects
  } = useApp();

  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [notifOpen, setNotifOpen] = useState<boolean>(false);
  const [repDropdownOpen, setRepDropdownOpen] = useState<boolean>(false);
  const [searchResultsOpen, setSearchResultsOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setCurrentDate(now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredProspects = searchQuery.trim() === '' 
    ? [] 
    : prospects.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.keyRequirements.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5);

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 md:px-6 backdrop-blur-md">
      {/* Search Bar */}
      <div className="relative flex-1 max-w-md mr-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search prospects, companies, requirements, actions..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchResultsOpen(true);
            }}
            onFocus={() => setSearchResultsOpen(true)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-8 py-2 text-xs font-medium text-slate-800 placeholder-slate-400 transition-all focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSearchResultsOpen(false);
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {searchResultsOpen && filteredProspects.length > 0 && (
          <div className="absolute left-0 top-full mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="px-2 py-1 text-[11px] font-semibold uppercase text-slate-400">Prospect Matches</div>
            {filteredProspects.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  navigate('prospect-detail', p.id);
                  setSearchResultsOpen(false);
                  setSearchQuery('');
                }}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-xs hover:bg-slate-50 cursor-pointer transition"
              >
                <div>
                  <div className="font-bold text-slate-900">{p.name}</div>
                  <div className="text-[11px] text-slate-500">{p.company} • {p.position}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-900">{formatCurrency(p.dealValue)}</div>
                  <div className="text-[10px] text-brand-600 font-medium">{p.stage}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Date & Time display */}
        <div className="hidden lg:flex items-center gap-2 rounded-lg bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200/60">
          <Calendar className="h-3.5 w-3.5 text-slate-500" />
          <span>{currentDate}</span>
          <span className="text-slate-300">•</span>
          <Clock className="h-3.5 w-3.5 text-slate-500" />
          <span className="font-mono text-slate-700">{currentTime}</span>
        </div>

        {/* Sales Rep Selector */}
        <div className="relative">
          <button
            onClick={() => setRepDropdownOpen(!repDropdownOpen)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 transition"
          >
            <img
              src={currentRep.avatar}
              alt={currentRep.name}
              className="h-6 w-6 rounded-full object-cover ring-1 ring-slate-200"
            />
            <span className="hidden sm:inline font-semibold">{currentRep.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {repDropdownOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-50">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase text-slate-400">Switch Sales Rep</div>
              {SALES_REPS.map((rep) => (
                <button
                  key={rep.id}
                  onClick={() => {
                    switchRep(rep.id);
                    setRepDropdownOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition ${
                    currentRep.id === rep.id ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <img src={rep.avatar} alt={rep.name} className="h-6 w-6 rounded-full object-cover" />
                    <div className="text-left">
                      <div className="font-medium leading-tight">{rep.name}</div>
                      <div className="text-[10px] text-slate-400">{rep.role}</div>
                    </div>
                  </div>
                  {currentRep.id === rep.id && <Check className="h-4 w-4 text-brand-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Flyout */}
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900 text-sm">Notifications & Alerts</h4>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-700">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 py-1">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => {
                      markNotificationRead(notif.id);
                      navigate(notif.linkToView as any, notif.prospectId);
                      setNotifOpen(false);
                    }}
                    className={`p-2.5 rounded-lg cursor-pointer transition ${
                      notif.read ? 'hover:bg-slate-50 opacity-80' : 'bg-brand-50/40 hover:bg-brand-50/70'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5">
                        {notif.type === 'overdue' && <Flame className="h-4 w-4 text-rose-600" />}
                        {notif.type === 'high_intent' && <Sparkles className="h-4 w-4 text-brand-600" />}
                        {notif.type === 'at_risk' && <AlertCircle className="h-4 w-4 text-amber-600" />}
                        {notif.type === 'success' && <Check className="h-4 w-4 text-emerald-600" />}
                        {notif.type === 'recommendation' && <Sparkles className="h-4 w-4 text-indigo-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-xs">{notif.title}</span>
                          <span className="text-[10px] text-slate-400">{notif.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-snug">{notif.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-2.5 text-center">
                <button
                  onClick={() => {
                    navigate('queue');
                    setNotifOpen(false);
                  }}
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  View All in Follow-Up Queue →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Reset Demo Data Button */}
        <button
          onClick={resetToDefaultData}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-50 transition"
          title="Reset all demo data and state"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
          <span className="hidden xl:inline">Reset Demo</span>
        </button>

        {/* Primary CTA: + Add Conversation */}
        <button
          onClick={onOpenAddConversation}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-3.5 py-2 text-xs font-bold text-white shadow-md transition-all transform active:scale-95"
        >
          <Plus className="h-4 w-4" />
          <span>Add Conversation</span>
        </button>
      </div>
    </header>
  );
};
