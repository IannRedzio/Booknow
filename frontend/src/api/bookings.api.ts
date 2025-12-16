import api from './axios';
import type { Booking, BookingForm, BookingStatus, ApiResponse, PaginatedResponse } from '../types';

type BookingFilters = {
  date?: string;
  status?: BookingStatus;
  service_id?: string;
  page?: number;
  limit?: number;
}

export const bookingsApi = {
  // Public - create booking
  create: async (data: BookingForm & { user_id: string }): Promise<ApiResponse<Booking>> => {
    const response = await api.post<ApiResponse<Booking>>('/bookings', data);
    return response.data;
  },

  // Admin - get all with filters
  getAll: async (filters?: BookingFilters): Promise<PaginatedResponse<Booking>> => {
    const response = await api.get<PaginatedResponse<Booking>>('/admin/bookings', { params: filters });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Booking>> => {
    const response = await api.get<ApiResponse<Booking>>(`/admin/bookings/${id}`);
    return response.data;
  },

  // Admin - create manual booking
  createManual: async (data: BookingForm): Promise<ApiResponse<Booking>> => {
    const response = await api.post<ApiResponse<Booking>>('/admin/bookings', {
      ...data,
      source: 'manual',
    });
    return response.data;
  },

  update: async (id: string, data: Partial<BookingForm>): Promise<ApiResponse<Booking>> => {
    const response = await api.put<ApiResponse<Booking>>(`/admin/bookings/${id}`, data);
    return response.data;
  },

  updateStatus: async (id: string, status: BookingStatus): Promise<ApiResponse<Booking>> => {
    const response = await api.patch<ApiResponse<Booking>>(`/admin/bookings/${id}/status`, { status });
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete<ApiResponse<void>>(`/admin/bookings/${id}`);
    return response.data;
  },
};
