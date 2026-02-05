-- Location: supabase/migrations/20241028072722_salon_management_system.sql
-- Schema Analysis: Fresh project - no existing schema detected
-- Integration Type: Complete salon management system with authentication
-- Dependencies: None - new implementation

-- 1. Extensions & Types
CREATE TYPE public.user_role AS ENUM ('admin', 'manager', 'staff', 'customer');
CREATE TYPE public.service_category AS ENUM ('skincare', 'hair', 'nails', 'spa');
CREATE TYPE public.booking_status AS ENUM ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled');
CREATE TYPE public.staff_status AS ENUM ('active', 'inactive', 'on_leave');
CREATE TYPE public.appointment_duration AS ENUM ('30', '45', '60', '75', '90', '120', '150');

-- 2. Core Tables
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    role public.user_role DEFAULT 'customer'::public.user_role,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.service_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    category_type public.service_category NOT NULL,
    description TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    category_id UUID REFERENCES public.service_categories(id) ON DELETE CASCADE,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    duration public.appointment_duration NOT NULL,
    staff_count INTEGER DEFAULT 1,
    image_url TEXT,
    image_alt TEXT,
    is_popular BOOLEAN DEFAULT false,
    discount_percentage INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.staff_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    specializations TEXT[],
    bio TEXT,
    experience_years INTEGER,
    rating DECIMAL(3,2) DEFAULT 0.0,
    total_reviews INTEGER DEFAULT 0,
    hourly_rate DECIMAL(10,2),
    status public.staff_status DEFAULT 'active'::public.staff_status,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.service_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    staff_id UUID REFERENCES public.staff_members(id) ON DELETE SET NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status public.booking_status DEFAULT 'pending'::public.booking_status,
    notes TEXT,
    total_amount DECIMAL(10,2),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Junction Tables
CREATE TABLE public.staff_services (
    staff_id UUID REFERENCES public.staff_members(id) ON DELETE CASCADE,
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    PRIMARY KEY (staff_id, service_id)
);

-- 4. Essential Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_services_category_id ON public.services(category_id);
CREATE INDEX idx_services_is_active ON public.services(is_active);
CREATE INDEX idx_services_is_popular ON public.services(is_popular);
CREATE INDEX idx_staff_members_user_id ON public.staff_members(user_id);
CREATE INDEX idx_staff_members_status ON public.staff_members(status);
CREATE INDEX idx_service_reviews_service_id ON public.service_reviews(service_id);
CREATE INDEX idx_bookings_customer_id ON public.bookings(customer_id);
CREATE INDEX idx_bookings_service_id ON public.bookings(service_id);
CREATE INDEX idx_bookings_appointment_date ON public.bookings(appointment_date);
CREATE INDEX idx_bookings_status ON public.bookings(status);

-- 5. Functions (MUST BE BEFORE RLS POLICIES)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, full_name, role)
    VALUES (
        NEW.id, 
        NEW.email, 
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'role', 'customer')::public.user_role
    );
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_service_rating()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE public.services 
    SET updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.service_id;
    RETURN NEW;
END;
$$;

-- 6. Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_services ENABLE ROW LEVEL SECURITY;

-- 7. RLS Policies (Using 7-Pattern System)

-- Pattern 1: Core user table (user_profiles) - Simple only, no functions
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Pattern 4: Public read, private write for service data
CREATE POLICY "public_can_read_service_categories"
ON public.service_categories
FOR SELECT
TO public
USING (is_active = true);

CREATE POLICY "admins_manage_service_categories"
ON public.service_categories
FOR ALL
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() 
    AND up.role IN ('admin', 'manager')
));

CREATE POLICY "public_can_read_services"
ON public.services
FOR SELECT
TO public
USING (is_active = true);

CREATE POLICY "admins_manage_services"
ON public.services
FOR ALL
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() 
    AND up.role IN ('admin', 'manager')
));

-- Pattern 2: Simple user ownership for staff members
CREATE POLICY "staff_manage_own_profile"
ON public.staff_members
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "public_can_view_active_staff"
ON public.staff_members
FOR SELECT
TO public
USING (status = 'active');

-- Pattern 2: Simple user ownership for reviews
CREATE POLICY "users_manage_own_reviews"
ON public.service_reviews
FOR ALL
TO authenticated
USING (customer_id = auth.uid())
WITH CHECK (customer_id = auth.uid());

CREATE POLICY "public_can_read_reviews"
ON public.service_reviews
FOR SELECT
TO public
USING (true);

-- Pattern 2: Simple user ownership for bookings
CREATE POLICY "customers_manage_own_bookings"
ON public.bookings
FOR ALL
TO authenticated
USING (customer_id = auth.uid())
WITH CHECK (customer_id = auth.uid());

-- Staff can view their assigned bookings
CREATE POLICY "staff_can_view_assigned_bookings"
ON public.bookings
FOR SELECT
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.staff_members sm
    WHERE sm.id = staff_id AND sm.user_id = auth.uid()
));

-- Admins can manage all bookings
CREATE POLICY "admins_manage_all_bookings"
ON public.bookings
FOR ALL
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() 
    AND up.role IN ('admin', 'manager')
));

-- Pattern 2: Staff services junction
CREATE POLICY "staff_manage_own_services"
ON public.staff_services
FOR ALL
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.staff_members sm
    WHERE sm.id = staff_id AND sm.user_id = auth.uid()
));

CREATE POLICY "public_can_read_staff_services"
ON public.staff_services
FOR SELECT
TO public
USING (true);

-- 8. Triggers
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER on_service_review_created
    AFTER INSERT ON public.service_reviews
    FOR EACH ROW EXECUTE FUNCTION public.update_service_rating();

-- 9. Mock Data
DO $$
DECLARE
    admin_uuid UUID := gen_random_uuid();
    manager_uuid UUID := gen_random_uuid();
    staff_uuid UUID := gen_random_uuid();
    customer_uuid UUID := gen_random_uuid();
    
    skincare_category_id UUID := gen_random_uuid();
    hair_category_id UUID := gen_random_uuid();
    nails_category_id UUID := gen_random_uuid();
    spa_category_id UUID := gen_random_uuid();
    
    facial_service_id UUID := gen_random_uuid();
    haircut_service_id UUID := gen_random_uuid();
    manicure_service_id UUID := gen_random_uuid();
    massage_service_id UUID := gen_random_uuid();
    
    staff_member_id UUID := gen_random_uuid();
BEGIN
    -- Create auth users with complete fields
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (admin_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'admin@saloncare.com', crypt('admin123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Salon Administrator", "role": "admin"}'::jsonb, 
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (manager_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'manager@saloncare.com', crypt('manager123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Salon Manager", "role": "manager"}'::jsonb,
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (staff_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'staff@saloncare.com', crypt('staff123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Sarah Johnson", "role": "staff"}'::jsonb,
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (customer_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'customer@saloncare.com', crypt('customer123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Emma Wilson", "role": "customer"}'::jsonb,
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Create service categories
    INSERT INTO public.service_categories (id, name, category_type, description, image_url) VALUES
        (skincare_category_id, 'Skincare', 'skincare', 'Professional facial and skincare treatments', 'https://images.unsplash.com/photo-1731514967573-09e41afb2394'),
        (hair_category_id, 'Hair Care', 'hair', 'Hair cutting, styling, and color services', 'https://images.unsplash.com/photo-1675034742143-151fc66c9d0b'),
        (nails_category_id, 'Nail Care', 'nails', 'Manicure, pedicure, and nail art services', 'https://images.unsplash.com/photo-1554635435-66fb3115b3cf'),
        (spa_category_id, 'Spa Treatments', 'spa', 'Relaxation and wellness treatments', 'https://images.unsplash.com/photo-1496931236261-4972d7f6b177');

    -- Create services
    INSERT INTO public.services (
        id, name, description, category_id, price, original_price, duration, 
        staff_count, image_url, image_alt, is_popular, discount_percentage
    ) VALUES
        (facial_service_id, 'Deep Cleansing Facial', 
         'A comprehensive facial treatment that deeply cleanses pores, removes impurities, and leaves your skin refreshed and glowing.',
         skincare_category_id, 85.00, 95.00, '60', 1,
         'https://images.unsplash.com/photo-1731514967573-09e41afb2394',
         'Professional esthetician performing deep cleansing facial treatment on client with glowing skin',
         true, 10),
        (haircut_service_id, 'Signature Hair Cut & Style',
         'Expert hair cutting and styling service tailored to your face shape and lifestyle preferences.',
         hair_category_id, 65.00, null, '45', 1,
         'https://images.unsplash.com/photo-1675034742143-151fc66c9d0b',
         'Professional hairstylist cutting and styling woman hair in modern salon chair',
         true, 0),
        (manicure_service_id, 'Gel Manicure',
         'Long-lasting gel manicure with professional nail shaping, cuticle care, and your choice of premium gel colors.',
         nails_category_id, 45.00, null, '30', 1,
         'https://images.unsplash.com/photo-1554635435-66fb3115b3cf',
         'Close-up of hands receiving professional gel manicure with pink nail polish application',
         false, 0),
        (massage_service_id, 'Hot Stone Massage',
         'Relaxing full-body massage using heated volcanic stones to relieve tension and promote deep relaxation.',
         spa_category_id, 120.00, null, '90', 1,
         'https://images.unsplash.com/photo-1496931236261-4972d7f6b177',
         'Spa therapist placing hot stones on client back during relaxing massage treatment',
         false, 0);

    -- Create staff member
    INSERT INTO public.staff_members (
        id, user_id, specializations, bio, experience_years, rating, total_reviews, hourly_rate
    ) VALUES
        (staff_member_id, staff_uuid, 
         ARRAY['Skincare', 'Facial Treatments', 'Anti-aging'],
         'Certified esthetician with expertise in advanced skincare treatments and facial therapies.',
         5, 4.8, 124, 45.00);

    -- Create staff-service associations
    INSERT INTO public.staff_services (staff_id, service_id) VALUES
        (staff_member_id, facial_service_id);

    -- Create sample reviews
    INSERT INTO public.service_reviews (service_id, customer_id, rating, comment) VALUES
        (facial_service_id, customer_uuid, 5, 'Amazing facial treatment! My skin feels so refreshed and glowing.'),
        (haircut_service_id, customer_uuid, 5, 'Perfect haircut exactly what I wanted. Sarah is very skilled!');

    -- Create sample booking
    INSERT INTO public.bookings (
        customer_id, service_id, staff_id, appointment_date, appointment_time, 
        status, total_amount, notes
    ) VALUES
        (customer_uuid, facial_service_id, staff_member_id, 
         CURRENT_DATE + INTERVAL '3 days', '14:00:00',
         'confirmed', 85.00, 'First time customer - sensitive skin');

EXCEPTION
    WHEN OTHERS THEN
        RAISE NOTICE 'Mock data creation error: %', SQLERRM;
END $$;