/**
 * MSW Handlers - Dashboard Feature
 * Mock API responses for dashboard endpoints
 */

import { http, HttpResponse } from 'msw';
import type { DashboardData } from '../../features/dashboard/types';

const mockDashboardData: DashboardData = {
  stats: [
    {
      id: '1',
      label: 'Total Users',
      value: '2,543',
      change: 12.5,
      trend: 'up',
      icon: 'users',
    },
    {
      id: '2',
      label: 'Active Events',
      value: '18',
      change: 8.2,
      trend: 'up',
      icon: 'calendar',
    },
    {
      id: '3',
      label: 'Engagement Rate',
      value: '87%',
      change: 3.1,
      trend: 'down',
      icon: 'activity',
    },
    {
      id: '4',
      label: 'Monthly Goal',
      value: '94%',
      change: 5.7,
      trend: 'up',
      icon: 'target',
    },
  ],
  recentActivity: [
    {
      id: '1',
      title: 'New user registration',
      description: 'John Doe signed up for Tech Conference 2024',
      timestamp: '2 minutes ago',
      type: 'success',
    },
    {
      id: '2',
      title: 'Event reminder sent',
      description: 'Reminder emails sent to 150 attendees for upcoming workshop',
      timestamp: '15 minutes ago',
      type: 'info',
    },
    {
      id: '3',
      title: 'Payment received',
      description: 'Payment of $299.00 received for Premium Event Pass',
      timestamp: '1 hour ago',
      type: 'success',
    },
    {
      id: '4',
      title: 'Low attendance warning',
      description: 'Only 12 registrations for Data Science Meetup (capacity: 50)',
      timestamp: '2 hours ago',
      type: 'warning',
    },
    {
      id: '5',
      title: 'System update',
      description: 'Event management system updated to version 2.1.0',
      timestamp: '5 hours ago',
      type: 'info',
    },
  ],
};

export const dashboardHandlers = [
  http.get('/api/dashboard', () => {
    // Simulate network delay
    return HttpResponse.json(mockDashboardData, { status: 200 });
  }),
];
