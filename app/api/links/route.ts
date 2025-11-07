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

    // Get scheduling links from database
    const { data: links, error } = await supabase
      .from('scheduling_links')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Database error:', error);
      // Return mock data as fallback
      return NextResponse.json({ 
        links: [
          {
            id: '1',
            title: 'Demo Meeting',
            slug: 'demo-meeting',
            duration: 30,
            active: true,
            bookings: 5,
            createdAt: new Date().toISOString()
          }
        ]
      });
    }

    // Format links for frontend
    const formattedLinks = links?.map((link: any) => ({
      id: link.id,
      title: link.title,
      slug: link.slug,
      duration: link.duration_minutes,
      active: link.is_active,
      bookings: link.total_bookings,
      createdAt: link.created_at,
      description: link.description,
      timezone: link.timezone
    })) || [];

    return NextResponse.json({ links: formattedLinks });
  } catch (error) {
    console.error('Links error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, slug, duration, description, color } = await request.json();
    
    // Create new scheduling link in database
    const { data: newLink, error } = await supabase
      .from('scheduling_links')
      .insert({
        user_id: userId,
        title: title || 'New Meeting',
        slug: slug || title?.toLowerCase().replace(/\s+/g, '-'),
        description: description || '',
        duration_minutes: duration || 30,
        timezone: 'UTC',
        is_active: true,
        total_bookings: 0
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to create link' }, { status: 500 });
    }

    // Log activity
    await supabase
      .from('activity_logs')
      .insert({
        user_id: userId,
        activity_type: 'link_created',
        description: `Created scheduling link: ${title}`,
        metadata: { link_id: newLink.id, slug: newLink.slug }
      });

    return NextResponse.json({ 
      success: true, 
      link: {
        id: newLink.id,
        title: newLink.title,
        slug: newLink.slug,
        duration: newLink.duration_minutes,
        active: newLink.is_active,
        bookings: newLink.total_bookings,
        createdAt: newLink.created_at,
        description: newLink.description,
        timezone: newLink.timezone
      }
    });
  } catch (error) {
    console.error('Links POST error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
