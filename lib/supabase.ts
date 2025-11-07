// Temporary mock Supabase client for development
// Replace this with actual Supabase client once dependencies are installed

interface MockSession {
  access_token: string;
  user: any;
}

interface MockSubscription {
  unsubscribe: () => void;
}

interface MockSupabaseClient {
  from(table: string): any;
  auth: {
    getUser: () => Promise<{ data: { user: any } | null; error: null }>;
    getSession: () => Promise<{ data: { session: MockSession } | null; error: null }>;
    onAuthStateChange: (callback: (event: string, session: MockSession | null) => void) => { data: { subscription: MockSubscription } };
  };
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'mock-url';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-key';

// Mock database operations
const mockDatabase = {
  'user_analytics': new Map(),
  'scheduling_links': new Map(),
  'appointments': new Map(),
  'user_profiles': new Map(),
  'activity_logs': new Map()
};

// Mock Supabase client
export const supabase: MockSupabaseClient = {
  from(table: string) {
    return {
      select(columns?: string) {
        const mockData = Array.from(mockDatabase[table as keyof typeof mockDatabase]?.values() || []);
        return {
          eq(column: string, value: any) {
            const filtered = mockData.filter((item: any) => item[column] === value);
            return {
              order(column: string, options?: { ascending: boolean }) {
                const sorted = [...filtered].sort((a, b) => {
                  const direction = options?.ascending === false ? -1 : 1;
                  return direction * (new Date(a[column]).getTime() - new Date(b[column]).getTime());
                });
                return {
                  limit(count: number) {
                    return {
                      maybeSingle: () => Promise.resolve({ data: sorted[0] || null, error: null })
                    };
                  },
                  single: () => Promise.resolve({ data: sorted[0] || null, error: null }),
                  then(resolve: (value: any) => void) {
                    resolve({ data: sorted, error: null });
                  }
                };
              },
              maybeSingle: () => Promise.resolve({ data: filtered[0] || null, error: null }),
              single: () => Promise.resolve({ data: filtered[0] || null, error: null })
            };
          },
          order(column: string, options?: { ascending: boolean }) {
            const sorted = [...mockData].sort((a, b) => {
              const direction = options?.ascending === false ? -1 : 1;
              return direction * (new Date(a[column]).getTime() - new Date(b[column]).getTime());
            });
            return {
              limit(count: number) {
                return {
                  maybeSingle: () => Promise.resolve({ data: sorted[0] || null, error: null })
                };
              },
              single: () => Promise.resolve({ data: sorted[0] || null, error: null })
            };
          },
          limit(count: number) {
            const limited = mockData.slice(0, count);
            return {
              maybeSingle: () => Promise.resolve({ data: limited[0] || null, error: null })
            };
          },
          maybeSingle: () => Promise.resolve({ data: mockData[0] || null, error: null }),
          single: () => Promise.resolve({ data: mockData[0] || null, error: null })
        };
      },
      insert(data: any) {
        const newId = crypto.randomUUID();
        const record = { ...data, id: newId, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
        mockDatabase[table as keyof typeof mockDatabase].set(newId, record);
        return {
          select() {
            return {
              single: () => Promise.resolve({ data: record, error: null })
            };
          }
        };
      },
      update(data: any) {
        return {
          eq(column: string, value: any) {
            const records = Array.from(mockDatabase[table as keyof typeof mockDatabase]?.values() || []);
            const record = records.find((item: any) => item[column] === value);
            if (record) {
              const updatedRecord = { ...record, ...data, updated_at: new Date().toISOString() };
              mockDatabase[table as keyof typeof mockDatabase].set(record.id, updatedRecord);
              return {
                select() {
                  return {
                    maybeSingle: () => Promise.resolve({ data: updatedRecord, error: null })
                  };
                }
              };
            }
            return {
              select() {
                return {
                  maybeSingle: () => Promise.resolve({ data: null, error: { message: 'Record not found' } })
                };
              }
            };
          }
        };
      },
      delete() {
        return {
          eq(column: string, value: any) {
            const records = Array.from(mockDatabase[table as keyof typeof mockDatabase]?.values() || []);
            const record = records.find((item: any) => item[column] === value);
            if (record) {
              mockDatabase[table as keyof typeof mockDatabase].delete(record.id);
            }
            return Promise.resolve({ error: null });
          }
        };
      }
    };
  },
  auth: {
    getUser: () => {
      // Mock user authentication
      const mockUser = {
        id: 'mock-user-id',
        email: 'demo@savvycal.com',
        user_metadata: { name: 'Demo User' }
      };
      return Promise.resolve({ data: { user: mockUser }, error: null });
    },
    getSession: () => {
      // Mock session
      const mockSession = {
        access_token: 'mock-access-token',
        user: {
          id: 'mock-user-id',
          email: 'demo@savvycal.com'
        }
      };
      return Promise.resolve({ data: { session: mockSession }, error: null });
    },
    onAuthStateChange: (callback: (event: string, session: MockSession | null) => void) => {
      // Mock auth state change - for development, we'll just return a no-op subscription
      const mockSession: MockSession = {
        access_token: 'mock-access-token',
        user: {
          id: 'mock-user-id',
          email: 'demo@savvycal.com'
        }
      };
      
      // Immediately call callback with a mock session
      callback('SIGNED_IN', mockSession);
      
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              // No-op for mock
            }
          }
        }
      };
    }
  }
};

// Types for our database (keep these for TypeScript compatibility)
export interface UserProfile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  company?: string;
  timezone: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface SchedulingLink {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  description?: string;
  duration_minutes: number;
  available_days: number[];
  start_time: string;
  end_time: string;
  timezone: string;
  is_active: boolean;
  total_bookings: number;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: string;
  link_id: string;
  user_id: string;
  attendee_name: string;
  attendee_email: string;
  start_time: string;
  end_time: string;
  status: string;
  notes?: string;
  meeting_url?: string;
  created_at: string;
  updated_at: string;
}

export interface UserAnalytics {
  id: string;
  user_id: string;
  date: string;
  total_bookings: number;
  this_week_bookings: number;
  this_month_bookings: number;
  conversion_rate: number;
  created_at: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string;
  activity_type: string;
  description: string;
  metadata?: any;
  created_at: string;
}

console.warn('Using mock Supabase client. Install @supabase/supabase-js for real database integration.');