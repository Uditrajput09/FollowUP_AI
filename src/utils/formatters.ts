export function formatCurrency(value: number, compact: boolean = false): string {
  if (compact) {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}

export function formatShortDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateString;
  }
}

export function getPriorityColor(priority: string): { bg: string; text: string; border: string; badge: string; dot: string } {
  switch (priority) {
    case 'Critical':
      return {
        bg: 'bg-red-50 text-red-700 border-red-200',
        text: 'text-red-700',
        border: 'border-red-500',
        badge: 'bg-red-100 text-red-800 border-red-200',
        dot: 'bg-red-500'
      };
    case 'High':
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-200',
        text: 'text-amber-700',
        border: 'border-amber-500',
        badge: 'bg-amber-100 text-amber-800 border-amber-200',
        dot: 'bg-amber-500'
      };
    case 'Medium':
      return {
        bg: 'bg-blue-50 text-blue-700 border-blue-200',
        text: 'text-blue-700',
        border: 'border-blue-500',
        badge: 'bg-blue-100 text-blue-800 border-blue-200',
        dot: 'bg-blue-500'
      };
    case 'Low':
    default:
      return {
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        text: 'text-emerald-700',
        border: 'border-emerald-500',
        badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        dot: 'bg-emerald-500'
      };
  }
}

export function getStatusColor(status: string): { bg: string; text: string; dot: string } {
  switch (status) {
    case 'Overdue':
      return { bg: 'bg-rose-100/80 text-rose-800 border border-rose-200', text: 'text-rose-700', dot: 'bg-rose-500 animate-pulse' };
    case 'Due Today':
      return { bg: 'bg-amber-100/80 text-amber-800 border border-amber-200', text: 'text-amber-700', dot: 'bg-amber-500' };
    case 'Upcoming':
      return { bg: 'bg-blue-50 text-blue-700 border border-blue-200', text: 'text-blue-700', dot: 'bg-blue-500' };
    case 'Waiting for Reply':
      return { bg: 'bg-purple-50 text-purple-700 border border-purple-200', text: 'text-purple-700', dot: 'bg-purple-500' };
    case 'Completed':
      return { bg: 'bg-emerald-50 text-emerald-700 border border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500' };
    case 'Snoozed':
      return { bg: 'bg-slate-100 text-slate-700 border border-slate-200', text: 'text-slate-600', dot: 'bg-slate-400' };
    default:
      return { bg: 'bg-slate-100 text-slate-700 border border-slate-200', text: 'text-slate-700', dot: 'bg-slate-400' };
  }
}
