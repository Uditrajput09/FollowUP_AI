import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { PriorityBadge, StatusBadge } from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { SALES_REPS } from '../../data/mockData';
import { Priority, FollowUpStatus } from '../../types';
import { 
  Search, 
  Filter, 
  SendHorizontal, 
  CheckCircle, 
  Clock, 
  Calendar, 
  Sparkles, 
  Flame, 
  ChevronDown, 
  Download, 
  ExternalLink,
  ArrowUpDown,
  RotateCcw
} from 'lucide-react';

export const FollowUpQueueView: React.FC = () => {
  const { 
    followUps, 
    openQuickSend, 
    markFollowUpComplete, 
    snoozeFollowUp, 
    rescheduleFollowUp,
    navigate,
    prospects 
  } = useApp();

  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedRep, setSelectedRep] = useState<string>('all');
  const [minLeadScore, setMinLeadScore] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'priority' | 'dealValue' | 'dueDate' | 'intentScore' | 'riskScore'>('priority');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Selected items for bulk operations
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [rescheduleModalId, setRescheduleModalId] = useState<string | null>(null);
  const [newRescheduleDate, setNewRescheduleDate] = useState<string>('');

  const priorityWeights: Record<Priority, number> = {
    'Critical': 4,
    'High': 3,
    'Medium': 2,
    'Low': 1,
  };

  const filteredAndSortedFollowUps = useMemo(() => {
    return followUps
      .filter((item) => {
        // Search
        const matchesSearch = 
          item.prospectName.toLowerCase().includes(search.toLowerCase()) ||
          item.company.toLowerCase().includes(search.toLowerCase()) ||
          item.recommendedAction.toLowerCase().includes(search.toLowerCase());

        // Status
        const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;

        // Priority
        const matchesPriority = selectedPriority === 'all' || item.priority === selectedPriority;

        // Rep
        const matchesRep = selectedRep === 'all' || item.ownerId === selectedRep;

        // Min Intent / Lead Score
        const matchesScore = item.intentScore >= minLeadScore;

        return matchesSearch && matchesStatus && matchesPriority && matchesRep && matchesScore;
      })
      .sort((a, b) => {
        let comp = 0;
        if (sortBy === 'priority') {
          comp = priorityWeights[b.priority] - priorityWeights[a.priority];
        } else if (sortBy === 'dealValue') {
          comp = b.dealValue - a.dealValue;
        } else if (sortBy === 'intentScore') {
          comp = b.intentScore - a.intentScore;
        } else if (sortBy === 'riskScore') {
          comp = b.riskScore - a.riskScore;
        } else if (sortBy === 'dueDate') {
          comp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
        return sortOrder === 'asc' ? -comp : comp;
      });
  }, [followUps, search, selectedStatus, selectedPriority, selectedRep, minLeadScore, sortBy, sortOrder]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedItemIds(filteredAndSortedFollowUps.map(f => f.id));
    } else {
      setSelectedItemIds([]);
    }
  };

  const handleSelectItem = (id: string) => {
    setSelectedItemIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleBulkComplete = () => {
    selectedItemIds.forEach(id => markFollowUpComplete(id));
    setSelectedItemIds([]);
  };

  const handleExportCSV = () => {
    const headers = 'Priority,Prospect,Company,Deal Value,Status,Due Date,Intent Score,Risk Score,Recommended Action\n';
    const rows = filteredAndSortedFollowUps.map(f => 
      `"${f.priority}","${f.prospectName}","${f.company}",${f.dealValue},"${f.status}","${f.dueDate}",${f.intentScore},${f.riskScore},"${f.recommendedAction.replace(/"/g, '""')}"`
    ).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `followup_ai_queue_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const statusCounts = useMemo(() => {
    return {
      all: followUps.length,
      dueToday: followUps.filter(f => f.status === 'Due Today').length,
      overdue: followUps.filter(f => f.status === 'Overdue').length,
      upcoming: followUps.filter(f => f.status === 'Upcoming').length,
      waiting: followUps.filter(f => f.status === 'Waiting for Reply').length,
      completed: followUps.filter(f => f.status === 'Completed').length,
      snoozed: followUps.filter(f => f.status === 'Snoozed').length,
    };
  }, [followUps]);

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Follow-Up Execution Queue
            <span className="rounded-full bg-brand-100 text-brand-700 px-2.5 py-0.5 text-xs font-extrabold">
              {filteredAndSortedFollowUps.length} Actions
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            AI-prioritized pipeline actions. Review, personalize, and dispatch follow-ups to prevent deal decay.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedItemIds.length > 0 && (
            <button
              onClick={handleBulkComplete}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              Complete Selected ({selectedItemIds.length})
            </button>
          )}

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Status Pill Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'All Tasks', count: statusCounts.all },
          { id: 'Overdue', label: 'Overdue', count: statusCounts.overdue, alert: true },
          { id: 'Due Today', label: 'Due Today', count: statusCounts.dueToday, warn: true },
          { id: 'Upcoming', label: 'Upcoming', count: statusCounts.upcoming },
          { id: 'Waiting for Reply', label: 'Waiting for Reply', count: statusCounts.waiting },
          { id: 'Completed', label: 'Completed', count: statusCounts.completed },
          { id: 'Snoozed', label: 'Snoozed', count: statusCounts.snoozed },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedStatus(tab.id)}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
              selectedStatus === tab.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                selectedStatus === tab.id
                  ? 'bg-slate-700 text-white'
                  : tab.alert
                  ? 'bg-rose-100 text-rose-700 font-black'
                  : tab.warn
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Multi-Filter Toolbar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search prospect or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs text-slate-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        {/* Priority Filter */}
        <div>
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value="all">All Priorities</option>
            <option value="Critical">Critical Priority Only</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        {/* Sales Rep Filter */}
        <div>
          <select
            value={selectedRep}
            onChange={(e) => setSelectedRep(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value="all">All Sales Owners</option>
            {SALES_REPS.map((rep) => (
              <option key={rep.id} value={rep.id}>
                {rep.name}
              </option>
            ))}
          </select>
        </div>

        {/* Min Intent Score Filter */}
        <div>
          <select
            value={minLeadScore}
            onChange={(e) => setMinLeadScore(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value={0}>Any Intent Score</option>
            <option value={85}>High Intent (&gt;85%)</option>
            <option value={70}>Medium+ Intent (&gt;70%)</option>
          </select>
        </div>

        {/* Sort by */}
        <div>
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [by, order] = e.target.value.split('-');
              setSortBy(by as any);
              setSortOrder(order as any);
            }}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value="priority-desc">Sort: Priority (Critical first)</option>
            <option value="dealValue-desc">Sort: Deal Value ($ High to Low)</option>
            <option value="intentScore-desc">Sort: Intent Score (Highest)</option>
            <option value="riskScore-desc">Sort: Coldness Risk (Highest)</option>
            <option value="dueDate-asc">Sort: Due Date (Soonest)</option>
          </select>
        </div>
      </div>

      {/* Main Queue Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 pl-4 pr-2 w-10">
                  <input
                    type="checkbox"
                    checked={
                      filteredAndSortedFollowUps.length > 0 &&
                      selectedItemIds.length === filteredAndSortedFollowUps.length
                    }
                    onChange={handleSelectAll}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 h-3.5 w-3.5"
                  />
                </th>
                <th className="py-3.5 px-3">Priority</th>
                <th className="py-3.5 px-3">Prospect</th>
                <th className="py-3.5 px-3">Company</th>
                <th className="py-3.5 px-3">Deal Value</th>
                <th className="py-3.5 px-3">Last Contact</th>
                <th className="py-3.5 px-3">Next Follow-Up</th>
                <th className="py-3.5 px-3">Intent Score</th>
                <th className="py-3.5 px-3">Risk Score</th>
                <th className="py-3.5 px-3">Recommended Action</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredAndSortedFollowUps.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-12 text-center text-slate-400">
                    <Sparkles className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-semibold text-slate-700">No follow-up tasks match this filter</p>
                    <p className="text-xs text-slate-400 mt-1">Try clearing some filters to see other tasks.</p>
                  </td>
                </tr>
              ) : (
                filteredAndSortedFollowUps.map((item) => {
                  const isChecked = selectedItemIds.includes(item.id);
                  return (
                    <tr
                      key={item.id}
                      className={`hover:bg-slate-50 transition-colors group cursor-pointer ${
                        isChecked ? 'bg-brand-50/30' : ''
                      }`}
                      onClick={() => navigate('prospect-detail', item.prospectId)}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 pl-4 pr-2" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSelectItem(item.id)}
                          className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 h-3.5 w-3.5"
                        />
                      </td>

                      {/* Priority */}
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <PriorityBadge priority={item.priority} />
                      </td>

                      {/* Prospect */}
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <div className="font-bold text-slate-900 group-hover:text-brand-600 transition flex items-center gap-1.5">
                          {item.prospectName}
                          {item.priority === 'Critical' && (
                            <Flame className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400">{item.position}</div>
                      </td>

                      {/* Company */}
                      <td className="py-3.5 px-3 font-semibold text-slate-800 whitespace-nowrap">
                        {item.company}
                      </td>

                      {/* Deal Value */}
                      <td className="py-3.5 px-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                        {formatCurrency(item.dealValue)}
                      </td>

                      {/* Last Contact */}
                      <td className="py-3.5 px-3 whitespace-nowrap text-[11px] text-slate-500 font-mono">
                        {formatDate(item.lastContactDate)}
                      </td>

                      {/* Next Follow-Up */}
                      <td className="py-3.5 px-3 whitespace-nowrap text-[11px] font-mono">
                        <span className={item.status === 'Overdue' ? 'font-bold text-rose-600' : 'text-slate-700'}>
                          {formatDate(item.dueDate)}
                        </span>
                      </td>

                      {/* Intent Score */}
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <div className="w-10 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                item.intentScore >= 85 ? 'bg-emerald-500' : item.intentScore >= 70 ? 'bg-brand-500' : 'bg-amber-500'
                              }`}
                              style={{ width: `${item.intentScore}%` }}
                            />
                          </div>
                          <span className="font-mono text-[11px] font-bold text-slate-700">{item.intentScore}%</span>
                        </div>
                      </td>

                      {/* Risk Score */}
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            item.riskScore >= 75
                              ? 'bg-rose-100 text-rose-700'
                              : item.riskScore >= 50
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {item.riskScore}%
                        </span>
                      </td>

                      {/* Recommended Action */}
                      <td className="py-3.5 px-3 max-w-xs truncate text-xs text-slate-600" title={item.recommendedAction}>
                        <div className="flex items-center gap-1.5 truncate">
                          <Sparkles className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                          <span className="truncate">{item.recommendedAction}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <StatusBadge status={item.status} />
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openQuickSend(item)}
                            className="inline-flex items-center gap-1 rounded-lg bg-brand-600 hover:bg-brand-500 px-2.5 py-1.5 text-xs font-bold text-white shadow-sm transition"
                            title="Generate Message & Send"
                          >
                            <SendHorizontal className="w-3.5 h-3.5" />
                            <span>Draft & Send</span>
                          </button>

                          {item.status !== 'Completed' && (
                            <button
                              onClick={() => markFollowUpComplete(item.id)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition"
                              title="Mark Follow-Up Complete"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            onClick={() => snoozeFollowUp(item.id, 2)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
                            title="Snooze 2 Days"
                          >
                            <Clock className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => {
                              setRescheduleModalId(item.id);
                              setNewRescheduleDate(item.dueDate);
                            }}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
                            title="Reschedule Follow-Up"
                          >
                            <Calendar className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reschedule Modal */}
      {rescheduleModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900">Reschedule Follow-Up</h3>
            <p className="text-xs text-slate-500 mt-1">Select new target deadline for this prospect action.</p>
            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700 mb-1">New Target Date</label>
              <input
                type="date"
                value={newRescheduleDate}
                onChange={(e) => setNewRescheduleDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs font-medium text-slate-800"
              />
            </div>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={() => setRescheduleModalId(null)}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  rescheduleFollowUp(rescheduleModalId, newRescheduleDate);
                  setRescheduleModalId(null);
                }}
                className="rounded-lg bg-brand-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-500"
              >
                Save Date
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
