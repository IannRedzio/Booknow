import api from './axios';
import type { BusinessHour, ApiResponse } from '../types';

type BusinessHourInput = {
  day_of_week: number;
  start_time?: string;
  end_time?: string;
  is_active: boolean;
}

export const businessHoursApi = {
  getAll: async (): Promise<ApiResponse<BusinessHour[]>> => {
    const response = await api.get<ApiResponse<BusinessHour[]>>('/admin/business-hours');
    return response.data;
  },

  update: async (hours: BusinessHourInput[]): Promise<ApiResponse<BusinessHour[]>> => {
    const response = await api.put<ApiResponse<BusinessHour[]>>('/admin/business-hours', { hours });
    return response.data;
  },
};
