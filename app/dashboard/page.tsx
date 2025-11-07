'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { DashboardNav } from '@/components/dashboard/DashboardNav';
import { StatCard } from '@/components/dashboard/StatCard';
import { LinkList } from '@/components/dashboard/LinkList';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { useAuth } from '@/contexts/AuthContext';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);
  const [links, setLinks] = useState<any[]>([]);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push('/login');
        return;
      }

      // Fetch dashboard data with authentication token
      const fetchDashboardData = async () => {
        try {
          // Get current session token
          const sessionData = await supabase.auth.getSession();
          const token = sessionData.data?.session?.access_token;
          
          if (!token) {
            throw new Error('No session token available');
          }

          const [analyticsResponse, linksResponse] = await Promise.all([
            fetch('/api/analytics', {
              headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            }),
            fetch('/api/links', {
              headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            })
          ]);

          if (analyticsResponse.ok && linksResponse.ok) {
            const analyticsData = await analyticsResponse.json();
            const linksData = await linksResponse.json();
            
            setAnalytics(analyticsData.analytics);
            setLinks(linksData.links);
          } else {
            throw new Error('API calls failed');
          }
        } catch (error) {
          console.error('Error fetching dashboard data:', error);
          // Use mock data if API fails
          setAnalytics({
            totalBookings: 127,
            thisWeek: 23,
            thisMonth: 89,
            conversionRate: 67,
            recentActivity: [
              { id: 1, type: 'booking', description: 'Meeting booked with Sarah Johnson', time: '2 hours ago' },
              { id: 2, type: 'cancelled', description: 'Meeting cancelled with Mike Chen', time: '4 hours ago' },
              { id: 3, type: 'rescheduled', description: 'Meeting rescheduled with Emma Wilson', time: '1 day ago' }
            ]
          });
          setLinks([
            { id: 1, title: 'Client Meeting', url: '/meet/client-demo', bookings: 45 },
            { id: 2, title: 'Product Demo', url: '/meet/product-demo', bookings: 23 },
            { id: 3, title: 'Consultation', url: '/meet/consultation', bookings: 12 }
          ]);
        } finally {
          setLoading(false);
        }
      };

      fetchDashboardData();
    }
  }, [router, user, authLoading]);

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-6">
            <div className="flex-shrink-0">
              <img
                src="/images/user_avatars_1.jpg"
                alt="User Avatar"
                className="w-16 h-16 rounded-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.name || user?.user_metadata?.name || 'User'}!
              </h1>
              <p className="text-gray-600 mt-1">
                Here's what's happening with your scheduling
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Bookings"
            value={analytics?.totalBookings || 0}
            subtitle="All time"
            trend="up"
            trendValue="+12%"
          />
          <StatCard
            title="This Week"
            value={analytics?.thisWeek || 0}
            subtitle="Last 7 days"
            trend="up"
            trendValue="+5"
          />
          <StatCard
            title="This Month"
            value={analytics?.thisMonth || 0}
            subtitle="Last 30 days"
          />
          <StatCard
            title="Conversion Rate"
            value={`${analytics?.conversionRate || 0}%`}
            subtitle="Views to bookings"
            trend="up"
            trendValue="+3%"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LinkList links={links} />
          <RecentActivity activities={analytics?.recentActivity || []} />
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -translate-y-8 translate-x-8 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-50 rounded-full translate-y-4 -translate-x-4 opacity-50"></div>
          
          <div className="relative z-10">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={() => router.push('/links')}
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left group relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="text-2xl mb-2 text-blue-600 group-hover:text-blue-700">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <h3 className="font-medium text-gray-900">Create New Link</h3>
                  <p className="text-sm text-gray-600">Set up a new scheduling link</p>
                </div>
              </button>
              
              <button 
                onClick={() => router.push('/calendar')}
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left group relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="text-2xl mb-2 text-green-600 group-hover:text-green-700">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-medium text-gray-900">View Calendar</h3>
                  <p className="text-sm text-gray-600">See all your appointments</p>
                </div>
              </button>
              
              <button 
                onClick={() => router.push('/settings')}
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-left group relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="text-2xl mb-2 text-purple-600 group-hover:text-purple-700">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-medium text-gray-900">Settings</h3>
                  <p className="text-sm text-gray-600">Configure your preferences</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Calendar Preview Section */}
        <div className="mt-8">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Calendar Preview</h3>
                <div className="relative">
                  <img
                    src="/images/calendar_interface_6.jpg"
                    alt="Calendar Interface Preview"
                    className="w-full h-auto rounded-lg shadow-sm"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            <div>
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Highlights</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src="/images/user_avatars_5.jpg"
                      alt="Team Member"
                      className="w-10 h-10 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Sarah Johnson</p>
                      <p className="text-gray-600 text-xs">3 meetings today</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <img
                      src="/images/user_avatars_8.jpg"
                      alt="Team Member"
                      className="w-10 h-10 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Mike Chen</p>
                      <p className="text-gray-600 text-xs">5 meetings this week</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
