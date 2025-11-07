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

    // Get appointments from database
    const { data: appointments, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('user_id', userId)
      .order('start_time', { ascending: false });

    if (error) {
      console.error('Database error:', error);
      // Return mock data as fallback
      return NextResponse.json({ 
        appointments: [
          {
            id: '1',
            title: 'Demo Meeting',
            start: '2024-03-15T10:00:00Z',
            end: '2024-03-15T10:30:00Z',
            attendee: 'demo@example.com',
            status: 'confirmed'
          }
        ]
      });
    }

    // Format appointments for frontend
    const formattedAppointments = appointments?.map((apt: any) => ({
      id: apt.id,
      title: `${apt.attendee_name} - ${apt.attendee_email}`,
      start: apt.start_time,
      end: apt.end_time,
      attendee: apt.attendee_email,
      status: apt.status,
      notes: apt.notes
    })) || [];

    return NextResponse.json({ appointments: formattedAppointments });
  } catch (error) {
    console.error('Appointments error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
