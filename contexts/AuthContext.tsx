'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
// Mock User type for development
interface User {
  id: string;
  email?: string;
  user_metadata?: any;
  name?: string;
  created_at?: string;
}
import { supabase } from '@/lib/supabase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: any }>;
  signUp: (email: string, password: string, name?: string) => Promise<{ error?: any }>;
  signOut: () => Promise<{ error?: any }>;
  resetPassword: (email: string) => Promise<{ error?: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user on mount (one-time check)
  useEffect(() => {
    async function loadUser() {
      setLoading(true);
      try {
        const userData = await supabase.auth.getUser();
        const user = userData.data?.user;
        setUser(user);
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setLoading(false);
      }
    }
    loadUser();

    // Set up auth listener - KEEP SIMPLE, avoid any async operations in callback
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        // NEVER use any async operations in callback
        setUser(session?.user || null);
        if (!session?.user) {
          setLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // Sign in with email and password
  const signIn = async (email: string, password: string) => {
    try {
      // Mock authentication for development
      if (email === 'demo@savvycal.com' && password === 'demo123') {
        const mockUser = {
          id: 'demo-user-id',
          email: email,
          user_metadata: { name: 'Demo User' }
        };
        setUser(mockUser);
        return { data: { user: mockUser }, error: null };
      }
      
      return { error: { message: 'Invalid credentials' } };
    } catch (error) {
      console.error('Sign in error:', error);
      return { error };
    }
  };

  // Sign up with email and password
  const signUp = async (email: string, password: string, name?: string) => {
    try {
      // Mock sign up for development
      const mockUser = {
        id: 'new-user-id',
        email: email,
        user_metadata: { name: name || email.split('@')[0] }
      };
      setUser(mockUser);
      return { data: { user: mockUser }, error: null };
    } catch (error) {
      console.error('Sign up error:', error);
      return { error };
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      setUser(null);
      return { error: null };
    } catch (error) {
      console.error('Sign out error:', error);
      return { error };
    }
  };

  // Reset password
  const resetPassword = async (email: string) => {
    try {
      // Mock password reset for development
      return { error: null };
    } catch (error) {
      console.error('Password reset error:', error);
      return { error };
    }
  };



  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}