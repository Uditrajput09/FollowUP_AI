import React from 'react';
import { AIInsightTicker } from '../common/AIInsightTicker';
import { KPICards } from './KPICards';
import { PriorityFollowUps } from './PriorityFollowUps';
import { LeadsAtRisk } from './LeadsAtRisk';
import { NextBestActions } from './NextBestActions';
import { RecentActivity } from './RecentActivity';

export const DashboardView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top AI Insights Banner */}
      <AIInsightTicker />

      {/* 6 Key Performance Metric Cards */}
      <KPICards />

      {/* Priority Follow-Ups Queue Table */}
      <PriorityFollowUps />

      {/* Leads at Risk of Going Cold */}
      <LeadsAtRisk />

      {/* AI Recommended Next Best Actions */}
      <NextBestActions />

      {/* Recent Intelligence Activity Feed */}
      <RecentActivity />
    </div>
  );
};
