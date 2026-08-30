import React from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../common/StatCard';
import { formatCurrency } from '../../utils/formatters';
import { 
  Users, 
  Clock, 
  AlertCircle, 
  Flame, 
  DollarSign, 
  CheckCircle2 
} from 'lucide-react';

export const KPICards: React.FC = () => {
  const { kpis, navigate } = useApp();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <StatCard
        title="Active Prospects"
        value={128}
        subtitle="18 currently in queue"
        icon={Users}
        trend={{ value: '+12%', isPositive: true, label: 'vs last week' }}
        variant="default"
        onClick={() => navigate('prospects')}
      />

      <StatCard
        title="Due Today"
        value={23}
        subtitle="Action required today"
        icon={Clock}
        trend={{ value: '4 pending', isPositive: false, label: 'remaining' }}
        variant="warning"
        onClick={() => navigate('queue')}
      />

      <StatCard
        title="Overdue Follow-Ups"
        value={8}
        subtitle="High deal churn risk"
        icon={AlertCircle}
        trend={{ value: '+2 new', isPositive: false, label: 'needs rescue' }}
        variant="critical"
        onClick={() => navigate('queue')}
      />

      <StatCard
        title="High-Intent Leads"
        value={17}
        subtitle=">85% buying intent"
        icon={Flame}
        trend={{ value: '+5', isPositive: true, label: 'this week' }}
        variant="brand"
        onClick={() => navigate('prospects')}
      />

      <StatCard
        title="Pipeline at Risk"
        value={formatCurrency(420000, true)}
        subtitle="Delayed follow-up pipeline"
        icon={DollarSign}
        trend={{ value: '-$65K', isPositive: true, label: 'rescued today' }}
        variant="critical"
        onClick={() => navigate('queue')}
      />

      <StatCard
        title="Completion Rate"
        value="87%"
        subtitle="SLA response benchmark"
        icon={CheckCircle2}
        trend={{ value: '+4.2%', isPositive: true, label: 'vs last month' }}
        variant="success"
        onClick={() => navigate('analytics')}
      />
    </div>
  );
};
