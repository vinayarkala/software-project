import { supabase } from '../lib/supabase';

export const authService = {
  // Sign in with email and password
  async signIn(email, password) {
    try {
      const { data, error } = await supabase?.auth?.signInWithPassword({
        email,
        password
      });
      
      if (error) {
        return { data: null, error };
      }
      
      return { data, error: null };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('AuthRetryableFetchError')) {
        return { 
          data: null, 
          error: { 
            message: 'Cannot connect to authentication service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.' 
          } 
        };
      }
      return { data: null, error: { message: 'Something went wrong. Please try again.' } };
    }
  },

  // Sign up with email and password
  async signUp(email, password, userData = {}) {
    try {
      const { data, error } = await supabase?.auth?.signUp({
        email,
        password,
        options: {
          data: {
            full_name: userData?.fullName || '',
            role: userData?.role || 'customer'
          }
        }
      });
      
      if (error) {
        return { data: null, error };
      }
      
      return { data, error: null };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch')) {
        return { 
          data: null, 
          error: { 
            message: 'Cannot connect to authentication service. Please check your internet connection and try again.' 
          } 
        };
      }
      return { data: null, error: { message: 'Something went wrong during registration.' } };
    }
  },

  // Sign out
  async signOut() {
    try {
      const { error } = await supabase?.auth?.signOut();
      if (error) {
        return { error };
      }
      return { error: null };
    } catch (error) {
      return { error: { message: 'Network error. Please try again.' } };
    }
  },

  // Get current session
  async getSession() {
    try {
      const { data: { session }, error } = await supabase?.auth?.getSession();
      if (error) {
        return { session: null, error };
      }
      return { session, error: null };
    } catch (error) {
      return { session: null, error: { message: 'Failed to get session.' } };
    }
  },

  // Get current user
  async getUser() {
    try {
      const { data: { user }, error } = await supabase?.auth?.getUser();
      if (error) {
        return { user: null, error };
      }
      return { user, error: null };
    } catch (error) {
      return { user: null, error: { message: 'Failed to get user.' } };
    }
  },

  // Get user profile from user_profiles table
  async getUserProfile(userId) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.select('*')?.eq('id', userId)?.single();
      
      if (error) {
        return { profile: null, error };
      }
      
      return { profile: data, error: null };
    } catch (error) {
      return { profile: null, error: { message: 'Failed to load user profile.' } };
    }
  },

  // Update user profile
  async updateUserProfile(userId, updates) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', userId)?.select()?.single();
      
      if (error) {
        return { data: null, error };
      }
      
      return { data, error: null };
    } catch (error) {
      return { data: null, error: { message: 'Failed to update profile.' } };
    }
  },

  // Reset password
  async resetPassword(email) {
    try {
      const { error } = await supabase?.auth?.resetPasswordForEmail(email);
      if (error) {
        return { error };
      }
      return { error: null };
    } catch (error) {
      return { error: { message: 'Failed to send password reset email.' } };
    }
  },

  // Update password
  async updatePassword(newPassword) {
    try {
      const { error } = await supabase?.auth?.updateUser({ 
        password: newPassword 
      });
      if (error) {
        return { error };
      }
      return { error: null };
    } catch (error) {
      return { error: { message: 'Failed to update password.' } };
    }
  }
};

export default authService;