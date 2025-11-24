/**
 * Dashboard Feature - StatCard Component
 * Displays a single statistic with trend indicator
 */

import { TrendingUp, TrendingDown, Users, Calendar, Activity, Target } from 'lucide-react';
import type { StatData } from '../types';

interface StatCardProps {
  stat: StatData;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  calendar: Calendar,
  activity: Activity,
  target: Target,
};

export function StatCard({ stat }: StatCardProps) {
  const Icon = iconMap[stat.icon] || Activity;
  const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
  const trendColor = stat.trend === 'up' ? 'text-success-600' : 'text-error-600';
  const trendBg = stat.trend === 'up' ? 'bg-success-50' : 'bg-error-50';

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-200 border border-neutral-200">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl bg-gradient-secondary`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${trendBg}`}>
          <TrendIcon className={`w-4 h-4 ${trendColor}`} />
          <span className={`text-sm font-semibold ${trendColor}`}>
            {Math.abs(stat.change)}%
          </span>
        </div>
      </div>
      <h3 className="text-3xl font-bold text-primary-900 mb-1">{stat.value}</h3>
      <p className="text-sm text-neutral-600 font-medium">{stat.label}</p>
    </div>
  );
}
