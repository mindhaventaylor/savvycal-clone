'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardNav } from '@/components/dashboard/DashboardNav';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { useAuth } from '@/contexts/AuthContext';

export default function CalendarPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      // Mock appointments data
      setAppointments([
        {
          id: 1,
          attendeeName: 'John Smith',
          attendeeEmail: 'john@example.com',
          startTime: '2025-11-06T10:00:00Z',
          notes: 'Product demo discussion'
        },
        {
          id: 2,
          attendeeName: 'Sarah Johnson',
          attendeeEmail: 'sarah@example.com',
          startTime: '2025-11-06T14:00:00Z',
          notes: 'Follow-up meeting'
        }
      ]);
    }
  }, [router, user, loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const getDaysInMonth = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    return { firstDay, daysInMonth, month, year };
  };

  const { firstDay, daysInMonth, month, year } = getDaysInMonth();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600 mt-1">View and manage your appointments</p>
        </div>

        {/* Calendar Header */}
        <div className="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Your schedule at a glance
              </h2>
              <p className="text-gray-600 mb-6">
                Stay organized and never miss an important meeting with our intuitive calendar interface.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-sm text-gray-600">Meetings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-sm text-gray-600">Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-sm text-gray-600">Busy</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/calendar_interface_2.png"
                alt="Calendar Interface"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">
                  {monthNames[month]} {year}
                </h2>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">
                    Previous
                  </button>
                  <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">
                    Next
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-sm font-semibold text-gray-700 py-2">
                    {day}
                  </div>
                ))}
                {Array.from({ length: firstDay }, (_, i) => (
                  <div key={`empty-${i}`} className="aspect-square"></div>
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => (
                  <div
                    key={i + 1}
                    className="aspect-square flex items-center justify-center border border-gray-200 rounded hover:bg-blue-50 cursor-pointer"
                  >
                    <span className="text-sm text-gray-900">{i + 1}</span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Upcoming</h2>
            </CardHeader>
            <CardBody className="divide-y divide-gray-200">
              {appointments.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No appointments scheduled</p>
              ) : (
                appointments.map((apt: any) => (
                  <div key={apt.id} className="py-3">
                    <h3 className="font-medium text-gray-900">{apt.attendeeName}</h3>
                    <p className="text-sm text-gray-600">{apt.attendeeEmail}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(apt.startTime).toLocaleString()}
                    </p>
                    {apt.notes && (
                      <p className="text-sm text-gray-600 mt-1">{apt.notes}</p>
                    )}
                  </div>
                ))
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
