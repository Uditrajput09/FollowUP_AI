import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
    label?: string;
  };
  variant?: 'default' | 'critical' | 'warning' | 'success' | 'brand';
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
  onClick,
}) => {
  let cardStyles = 'border-slate-200/80 bg-white hover:border-slate-300';
  let iconBg = 'bg-slate-100 text-slate-700';

  if (variant === 'critical') {
    cardStyles = 'border-red-200 bg-gradient-to-br from-white to-red-50/30 hover:border-red-300';
    iconBg = 'bg-red-100 text-red-600';
  } else if (variant === 'warning') {
    cardStyles = 'border-amber-200 bg-gradient-to-br from-white to-amber-50/30 hover:border-amber-300';
    iconBg = 'bg-amber-100 text-amber-600';
  } else if (variant === 'success') {
    cardStyles = 'border-emerald-200 bg-gradient-to-br from-white to-emerald-50/30 hover:border-emerald-300';
    iconBg = 'bg-emerald-100 text-emerald-600';
  } else if (variant === 'brand') {
    cardStyles = 'border-brand-200 bg-gradient-to-br from-white to-brand-50/40 hover:border-brand-300';
    iconBg = 'bg-brand-100 text-brand-600';
  }

  return (
    <div
      onClick={onClick}
      className={`relative rounded-xl border p-5 shadow-card transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5' : ''
      } ${cardStyles}`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">{value}</h3>
          </div>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${iconBg} shadow-sm`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100/80">
        {subtitle && <span className="text-xs text-slate-500 font-medium">{subtitle}</span>}
        {trend && (
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
              trend.isPositive ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {trend.isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {trend.value}
            {trend.label && <span className="ml-1 text-[11px] font-normal text-slate-400">{trend.label}</span>}
          </span>
        )}
      </div>
    </div>
  );
};
