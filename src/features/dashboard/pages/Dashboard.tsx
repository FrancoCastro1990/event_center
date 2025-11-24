/**
 * Dashboard Feature - Main Page Component
 */

import { Loader2 } from 'lucide-react';
import { DashboardService } from '../services/DashboardService';
import { useDashboard } from '../hooks/useDashboard';
import { StatCard, ActivityCard } from '../components';
import type { DashboardProps } from '../types';

// Instantiate service OUTSIDE component (dependency injection pattern)
const dashboardService = new DashboardService('/api');

export function Dashboard({ className = '' }: DashboardProps) {
  const { data, isLoading, isError, error } = useDashboard(dashboardService);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-secondary-500 animate-spin mx-auto mb-4" />
          <p className="text-lg text-neutral-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-primary-50 flex items-center justify-center p-8">
        <div className="bg-error-50 border border-error-200 rounded-2xl p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold text-error-900 mb-2">Error Loading Dashboard</h2>
          <p className="text-error-700">{error?.message || 'An unexpected error occurred'}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className={`min-h-screen bg-primary-50 ${className}`.trim()}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary-900 mb-2">Dashboard</h1>
          <p className="text-lg text-neutral-600">
            Welcome to your overview. Here's what's happening today.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {data.stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-neutral-200">
          <h2 className="text-2xl font-bold text-primary-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {data.recentActivity.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
