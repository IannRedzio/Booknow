// User types
export type User = {
  id: string;
  email: string;
  business_name: string;
  created_at: string;
  updated_at: string;
}

export type AuthResponse = {
  success: boolean;
  message?: string;
  data: {
    user: User;
    token: string;
  };
}

// Service types
export type Service = {
  id: string;
  user_id: string;
  name: string;
  duration: number;
  price: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

// Business Hours types
export type BusinessHour = {
  id: string;
  user_id: string;
  day_of_week: number;
  day_name?: string;
  start_time: string | null;
  end_time: string | null;
  is_active: boolean;
}

// Booking types
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
export type BookingSource = 'web' | 'manual' | 'whatsapp';

export type Booking = {
  id: string;
  user_id: string;
  service_id: string;
  service?: Service;
  client_name: string;
  client_email: string;
  client_phone: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  status: BookingStatus;
  source: BookingSource;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// API Response types
export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  error?: string;
  data: T;
}

export type PaginatedResponse<T> = {
  success: boolean;
  data: {
    bookings: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

// Availability types
export type AvailabilityResponse = {
  date: string;
  service: {
    id: string;
    name: string;
    duration: number;
  };
  availableSlots: string[];
}

// Form types
export type LoginForm = {
  email: string;
  password: string;
}

export type RegisterForm = {
  email: string;
  password: string;
  business_name: string;
}

export type ServiceForm = {
  name: string;
  duration: number;
  price?: number;
  active?: boolean;
}

export type BookingForm = {
  service_id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  booking_date: string;
  start_time: string;
  notes?: string;
}
