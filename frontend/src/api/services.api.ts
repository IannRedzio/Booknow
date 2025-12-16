import api from './axios';
import type { Service, ServiceForm, ApiResponse } from '../types';

export const servicesApi = {
  // Public - get active services
  getAll: async (userId?: string): Promise<ApiResponse<Service[]>> => {
    const params = userId ? { user_id: userId } : {};
    const response = await api.get<ApiResponse<Service[]>>('/services', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Service>> => {
    const response = await api.get<ApiResponse<Service>>(`/services/${id}`);
    return response.data;
  },

  // Admin - CRUD
  create: async (data: ServiceForm): Promise<ApiResponse<Service>> => {
    const response = await api.post<ApiResponse<Service>>('/admin/services', data);
    return response.data;
  },

  update: async (id: string, data: Partial<ServiceForm>): Promise<ApiResponse<Service>> => {
    const response = await api.put<ApiResponse<Service>>(`/admin/services/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete<ApiResponse<void>>(`/admin/services/${id}`);
    return response.data;
  },

  // Admin - get all including inactive
  getAllAdmin: async (): Promise<ApiResponse<Service[]>> => {
    const response = await api.get<ApiResponse<Service[]>>('/admin/services');
    return response.data;
  },
};
