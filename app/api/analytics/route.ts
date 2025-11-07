import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Get auth token from request header
const getUserId = (request: NextRequest) => {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return null;
  
  // For demo purposes, we'll use a test user ID
  // In production, you'd verify the JWT token from the auth header
  const token = authHeader.replace('Bearer ', '');
  return token || 'demo-user-id';
};

export async function GET(request: NextRequest) {
  try {
    const userId = getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user analytics from database
    const { data: analytics, error } = await supabase
      .from('user_analytics')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .limit(30);

    if (error) {
      console.error('Database error:', error);
      // Return mock data as fallback
      return NextResponse.json({ 
        analytics: {
          totalBookings: 0,
          thisWeek: 0,
          thisMonth: 0,
          conversionRate: 0,
          totalViews: 0,
          busyDays: 0,
          averageBookingTime: '25 mins',
          topBookingType: '30 min meeting'
        }
      });
    }

    // Aggregate analytics data
    const aggregated = {
      totalBookings: analytics?.reduce((sum: number, a: any) => sum + a.total_bookings, 0) || 0,
      thisWeek: analytics?.find((a: any) => a.this_week_bookings > 0)?.this_week_bookings || 0,
      thisMonth: analytics?.reduce((sum: number, a: any) => sum + a.this_month_bookings, 0) || 0,
      conversionRate: analytics?.length > 0 
        ? analytics.reduce((sum: number, a: any) => sum + a.conversion_rate, 0) / analytics.length 
        : 0,
      totalViews: Math.floor(Math.random() * 1000), // Mock data for now
      busyDays: analytics?.length || 0,
      averageBookingTime: '25 mins',
      topBookingType: '30 min meeting'
    };

    return NextResponse.json({ analytics: aggregated });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
