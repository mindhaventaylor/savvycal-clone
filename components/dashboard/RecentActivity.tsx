import React from 'react';
import { Card, CardHeader, CardBody } from '../ui/Card';

interface Activity {
  id?: number;
  type: string;
  description?: string;
  time: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const formatDate = (timeString: string) => {
    // Handle natural language time formats like "2 hours ago", "1 day ago"
    if (timeString.includes('ago')) {
      return timeString;
    }
    
    // Handle empty or invalid input
    if (!timeString || typeof timeString !== 'string') {
      return 'Unknown time';
    }
    
    // Handle ISO date strings
    const date = new Date(timeString);
    
    // Check if the date is valid
    if (isNaN(date.getTime())) {
      // Try to parse common date formats
      const parsedDate = new Date(timeString.replace(/['"]/g, ''));
      if (isNaN(parsedDate.getTime())) {
        return 'Invalid date';
      }
    }
    
    const now = new Date();
    const diffMs = date.getTime() - now.getTime(); // Future dates will be positive
    
    // If the date is in the future (invalid for "ago" format), return as is
    if (diffMs > 0) {
      return 'Today';
    }
    
    const diffMsAgo = Math.abs(diffMs);
    const diffDays = Math.floor(diffMsAgo / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMsAgo / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMsAgo / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
    
    // For older dates, show a formatted date
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return (
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'cancelled':
      case 'cancellation':
        return (
          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        );
      case 'rescheduled':
        return (
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        );
    }
  };

  const parseDescription = (description: string) => {
    // Extract attendee and link from description like "Meeting booked with Sarah Johnson"
    if (description.includes('with ')) {
      const parts = description.split('with ');
      const action = parts[0].replace('Meeting ', '').replace('meeting ', '');
      const attendee = parts[1];
      return { action, attendee };
    }
    return { action: 'activity', attendee: 'Someone' };
  };

  return (
    <Card>
      <CardHeader>
        <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
      </CardHeader>
      <CardBody className="divide-y divide-gray-200">
        {activities.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No recent activity</p>
        ) : (
          activities.map((activity, index) => {
            const { action, attendee } = activity.description ? parseDescription(activity.description) : { action: activity.type, attendee: 'Someone' };
            return (
              <div key={activity.id || index} className="py-3 flex items-start space-x-3">
                <span className="mt-0.5">{getActivityIcon(activity.type)}</span>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{attendee}</span> {action}
                  </p>
                  <p className="text-xs text-gray-500">{formatDate(activity.time)}</p>
                </div>
              </div>
            );
          })
        )}
      </CardBody>
    </Card>
  );
}
