/**
 * Dashboard Feature - Type Definitions
 */

export interface StatData {
  id: string;
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
  icon: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface DashboardData {
  stats: StatData[];
  recentActivity: ActivityItem[];
}

export interface DashboardProps {
  className?: string;
}
