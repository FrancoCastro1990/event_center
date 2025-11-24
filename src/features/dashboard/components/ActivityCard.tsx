/**
 * Dashboard Feature - ActivityCard Component
 * Displays a recent activity item
 */

import { Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import type { ActivityItem } from '../types';

interface ActivityCardProps {
  activity: ActivityItem;
}

const typeConfig = {
  info: {
    icon: Info,
    bgColor: 'bg-primary-50',
    iconColor: 'text-primary-600',
    borderColor: 'border-primary-200',
  },
  success: {
    icon: CheckCircle,
    bgColor: 'bg-success-50',
    iconColor: 'text-success-600',
    borderColor: 'border-success-200',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-warning-50',
    iconColor: 'text-warning-600',
    borderColor: 'border-warning-200',
  },
  error: {
    icon: XCircle,
    bgColor: 'bg-error-50',
    iconColor: 'text-error-600',
    borderColor: 'border-error-200',
  },
};

export function ActivityCard({ activity }: ActivityCardProps) {
  const config = typeConfig[activity.type];
  const Icon = config.icon;

  return (
    <div className={`flex gap-4 p-4 rounded-xl border ${config.borderColor} ${config.bgColor} hover:shadow-md transition-shadow duration-200`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${config.iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-primary-900 mb-1">{activity.title}</h4>
        <p className="text-sm text-neutral-600 mb-2">{activity.description}</p>
        <time className="text-xs text-neutral-500 font-medium">{activity.timestamp}</time>
      </div>
    </div>
  );
}
