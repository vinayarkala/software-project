import { supabase } from '../lib/superbase';

// Service Categories Operations
export const salonService = {
  // Categories
  async getCategories() {
    try {
      const { data, error } = await supabase?.from('service_categories')?.select('*')?.eq('is_active', true)?.order('name');
      
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Services
  async getServices(filters = {}) {
    try {
      let query = supabase?.from('services')?.select(`
          *,
          category:service_categories(id, name, category_type),
          reviews:service_reviews(rating),
          staff_services(staff_id)
        `)?.eq('is_active', true);

      // Apply filters
      if (filters?.category && filters?.category !== 'all') {
        query = query?.eq('service_categories.category_type', filters?.category);
      }

      if (filters?.search) {
        query = query?.or(`name.ilike.%${filters?.search}%,description.ilike.%${filters?.search}%`);
      }

      if (filters?.priceRange) {
        query = query?.gte('price', filters?.priceRange?.[0])?.lte('price', filters?.priceRange?.[1]);
      }

      if (filters?.duration && filters?.duration !== 'all') {
        const durationMinutes = parseInt(filters?.duration);
        if (filters?.duration === '30') {
          query = query?.lte('duration::integer', 30);
        } else if (filters?.duration === '60') {
          query = query?.lte('duration::integer', 60);
        } else if (filters?.duration === '90') {
          query = query?.lte('duration::integer', 90);
        } else if (filters?.duration === '120') {
          query = query?.gte('duration::integer', 120);
        }
      }

      // Apply sorting
      switch (filters?.sort) {
        case 'price-low':
          query = query?.order('price', { ascending: true });
          break;
        case 'price-high':
          query = query?.order('price', { ascending: false });
          break;
        case 'duration':
          query = query?.order('duration', { ascending: true });
          break;
        case 'newest':
          query = query?.order('created_at', { ascending: false });
          break;
        case 'popularity':
        default:
          query = query?.order('is_popular', { ascending: false })?.order('created_at', { ascending: false });
          break;
      }

      const { data, error } = await query;
      
      if (error) throw error;

      // Process data to match component expectations
      const processedData = data?.map(service => ({
        ...service,
        category: service?.category?.category_type || 'spa',
        rating: service?.reviews?.length > 0 
          ? service?.reviews?.reduce((sum, review) => sum + review?.rating, 0) / service?.reviews?.length 
          : 4.5,
        reviewCount: service?.reviews?.length || 0,
        staffCount: service?.staff_services?.length || 1,
        imageAlt: service?.image_alt || `${service?.name} service image`
      }));

      return { data: processedData, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async getServiceById(id) {
    try {
      const { data, error } = await supabase?.from('services')?.select(`
          *,
          category:service_categories(*),
          reviews:service_reviews(*),
          staff_services(
            staff_id,
            staff:staff_members(
              *,
              user:user_profiles(full_name, avatar_url)
            )
          )
        `)?.eq('id', id)?.eq('is_active', true)?.single();
      
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Staff Operations
  async getStaffMembers() {
    try {
      const { data, error } = await supabase?.from('staff_members')?.select(`
          *,
          user:user_profiles(full_name, email, avatar_url),
          staff_services(
            service:services(name, category:service_categories(name))
          )
        `)?.eq('status', 'active')?.order('created_at', { ascending: false });
      
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Bookings Operations
  async createBooking(bookingData) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('bookings')?.insert([{
          customer_id: user?.id,
          ...bookingData
        }])?.select()?.single();
      
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async getUserBookings() {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('bookings')?.select(`
          *,
          service:services(*),
          staff:staff_members(
            *,
            user:user_profiles(full_name)
          )
        `)?.eq('customer_id', user?.id)?.order('created_at', { ascending: false });
      
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Reviews Operations
  async createReview(reviewData) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('service_reviews')?.insert([{
          customer_id: user?.id,
          ...reviewData
        }])?.select()?.single();
      
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  async getServiceReviews(serviceId) {
    try {
      const { data, error } = await supabase?.from('service_reviews')?.select(`
          *,
          customer:user_profiles(full_name, avatar_url)
        `)?.eq('service_id', serviceId)?.order('created_at', { ascending: false });
      
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Real-time subscriptions
  subscribeToServices(callback) {
    return supabase?.channel('services-channel')?.on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'services' },
        callback
      )?.subscribe();
  },

  subscribeToBookings(callback) {
    return supabase?.channel('bookings-channel')?.on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookings' },
        callback
      )?.subscribe();
  }
};

export default salonService;