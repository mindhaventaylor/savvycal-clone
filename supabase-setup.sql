-- Supabase Database Setup Script for SavvyCal Clone
-- Run this script in your Supabase SQL Editor to set up the database schema

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    timezone VARCHAR(100) DEFAULT 'UTC',
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create scheduling_links table
CREATE TABLE IF NOT EXISTS scheduling_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL DEFAULT 30,
    available_days INTEGER[] DEFAULT ARRAY[1,2,3,4,5],
    start_time TIME DEFAULT '09:00',
    end_time TIME DEFAULT '17:00',
    timezone VARCHAR(100) DEFAULT 'UTC',
    is_active BOOLEAN DEFAULT true,
    total_bookings INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    link_id UUID NOT NULL,
    user_id UUID NOT NULL,
    attendee_name VARCHAR(255) NOT NULL,
    attendee_email VARCHAR(255) NOT NULL,
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    meeting_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_analytics table
CREATE TABLE IF NOT EXISTS user_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    date DATE NOT NULL,
    total_bookings INTEGER DEFAULT 0,
    this_week_bookings INTEGER DEFAULT 0,
    this_month_bookings INTEGER DEFAULT 0,
    conversion_rate DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create activity_logs table
CREATE TABLE IF NOT EXISTS activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    activity_type VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheduling_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies

-- User profiles policies
CREATE POLICY "Users can view own profile" ON user_profiles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" ON user_profiles
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Allow insert via edge function" ON user_profiles
    FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));

-- Scheduling links policies
CREATE POLICY "Users can view own links" ON scheduling_links
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create links" ON scheduling_links
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own links" ON scheduling_links
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own links" ON scheduling_links
    FOR DELETE USING (auth.uid() = user_id);

-- Appointments policies
CREATE POLICY "Users can view own appointments" ON appointments
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create appointments" ON appointments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own appointments" ON appointments
    FOR UPDATE USING (auth.uid() = user_id);

-- User analytics policies
CREATE POLICY "Users can view own analytics" ON user_analytics
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create analytics" ON user_analytics
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own analytics" ON user_analytics
    FOR UPDATE USING (auth.uid() = user_id);

-- Activity logs policies
CREATE POLICY "Users can view own activities" ON activity_logs
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create activities" ON activity_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_scheduling_links_user_id ON scheduling_links(user_id);
CREATE INDEX IF NOT EXISTS idx_scheduling_links_slug ON scheduling_links(slug);
CREATE INDEX IF NOT EXISTS idx_appointments_user_id ON appointments(user_id);
CREATE INDEX IF NOT EXISTS idx_appointments_link_id ON appointments(link_id);
CREATE INDEX IF NOT EXISTS idx_appointments_start_time ON appointments(start_time);
CREATE INDEX IF NOT EXISTS idx_user_analytics_user_id ON user_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_user_analytics_date ON user_analytics(date);
CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON activity_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_scheduling_links_updated_at BEFORE UPDATE ON scheduling_links
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_user_analytics_updated_at BEFORE UPDATE ON user_analytics
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Insert sample data for testing (replace with actual user IDs after setup)
-- These are examples and should be deleted for production use
/*
-- Sample scheduling links
INSERT INTO scheduling_links (user_id, title, slug, description, duration_minutes) VALUES
('00000000-0000-0000-0000-000000000001', 'Client Demo', 'client-demo', 'Product demonstration meeting', 30),
('00000000-0000-0000-0000-000000000001', 'Strategy Call', 'strategy-call', 'Strategic planning session', 45),
('00000000-0000-0000-0000-000000000001', 'Consultation', 'consultation', 'Initial consultation meeting', 60);

-- Sample appointments
INSERT INTO appointments (user_id, link_id, attendee_name, attendee_email, start_time, end_time, status) VALUES
('00000000-0000-0000-0000-000000000001', 
 (SELECT id FROM scheduling_links WHERE slug = 'client-demo' LIMIT 1), 
 'Sarah Johnson', 'sarah@company.com', 
 '2024-03-15 10:00:00+00', '2024-03-15 10:30:00+00', 'confirmed');

-- Sample analytics
INSERT INTO user_analytics (user_id, date, total_bookings, this_week_bookings, this_month_bookings, conversion_rate) VALUES
('00000000-0000-0000-0000-000000000001', CURRENT_DATE, 127, 23, 89, 67.5),
('00000000-0000-0000-0000-000000000001', CURRENT_DATE - INTERVAL '1 day', 124, 23, 86, 65.2);

-- Sample activities
INSERT INTO activity_logs (user_id, activity_type, description) VALUES
('00000000-0000-0000-0000-000000000001', 'link_created', 'Created scheduling link: Client Demo'),
('00000000-0000-0000-0000-000000000001', 'booking_confirmed', 'Meeting booked with Sarah Johnson');
*/
