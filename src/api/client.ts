import axios from 'axios';
import type { AuthResponse, Event, SwapRequest, SwapRequestsResponse, UserProfile } from '../types';

// Support both relative paths and full URLs for flexibility
const API_BASE = (import.meta as any).env.VITE_API_BASE_URL || '';
const API_URL = API_BASE ? `${API_BASE}/api` : '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: async (email: string, password: string, name: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', { email, password, name });
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
};

// Event APIs
export const eventAPI = {
  getMyEvents: async (): Promise<Event[]> => {
    const response = await api.get('/events');
    return response.data;
  },

  createEvent: async (
    title: string,
    startTime: string,
    endTime: string
  ): Promise<Event> => {
    const response = await api.post('/events', { title, startTime, endTime });
    return response.data;
  },

  updateEvent: async (
    id: string,
    data: Partial<Pick<Event, 'title' | 'startTime' | 'endTime' | 'status'>>
  ): Promise<Event> => {
    const response = await api.put(`/events/${id}`, data);
    return response.data;
  },

  deleteEvent: async (id: string): Promise<void> => {
    await api.delete(`/events/${id}`);
  },
};

// Swap APIs
export const swapAPI = {
  getSwappableSlots: async (): Promise<Event[]> => {
    const response = await api.get('/swappable-slots');
    return response.data;
  },

  getPendingRequestsCount: async (): Promise<{ count: number }> => {
    const response = await api.get('/swap-requests/count');
    return response.data;
  },

  getMySwapRequests: async (): Promise<SwapRequestsResponse> => {
    const response = await api.get('/swap-requests');
    return response.data;
  },

  createSwapRequest: async (
    mySlotId: string,
    theirSlotId: string
  ): Promise<SwapRequest> => {
    const response = await api.post('/swap-request', { mySlotId, theirSlotId });
    return response.data;
  },

  respondToSwapRequest: async (
    requestId: string,
    accept: boolean
  ): Promise<{ message: string; swapRequest: SwapRequest }> => {
    const response = await api.post(`/swap-response/${requestId}`, { accept });
    return response.data;
  },
};

// Profile APIs
export const profileAPI = {
  getUserProfile: async (): Promise<UserProfile> => {
    const response = await api.get('/profile');
    return response.data;
  },

  updateUserProfile: async (data: {
    name?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  }): Promise<{ message: string; user: any }> => {
    const response = await api.put('/profile', data);
    return response.data;
  },
};

// Matching APIs
export const matchingAPI = {
  getMatchRecommendations: async (eventId: string, limit?: number): Promise<any> => {
    const response = await api.get(`/matches/${eventId}`, {
      params: { limit },
    });
    return response.data;
  },

  getSwapSuggestions: async (limit?: number): Promise<any> => {
    const response = await api.get('/matches', {
      params: { limit },
    });
    return response.data;
  },
};

// Google Calendar APIs
export const googleCalendarAPI = {
  getAuthUrl: async (): Promise<{ authUrl: string }> => {
    const response = await api.get('/google/auth-url');
    return response.data;
  },

  getStatus: async (): Promise<{ connected: boolean; tokenExpiry?: string }> => {
    const response = await api.get('/google/status');
    return response.data;
  },

  connect: async (accessToken: string, refreshToken?: string, expiryDate?: number): Promise<any> => {
    const response = await api.post('/google/connect', {
      accessToken,
      refreshToken,
      expiryDate,
    });
    return response.data;
  },

  importEvents: async (calendarId?: string): Promise<any> => {
    const response = await api.post('/google/import', { calendarId });
    return response.data;
  },

  exportEvent: async (eventId: string): Promise<any> => {
    const response = await api.post(`/google/export/${eventId}`);
    return response.data;
  },

  syncEvent: async (eventId: string): Promise<any> => {
    const response = await api.post(`/google/sync/${eventId}`);
    return response.data;
  },

  disconnect: async (): Promise<any> => {
    const response = await api.post('/google/disconnect');
    return response.data;
  },
};

// Swap Chain APIs
export const swapChainAPI = {
  findPotentialChains: async (): Promise<any> => {
    const response = await api.get('/chains/potential');
    return response.data;
  },

  getUserChains: async (): Promise<any> => {
    const response = await api.get('/chains');
    return response.data;
  },

  createChain: async (participants: any[]): Promise<any> => {
    const response = await api.post('/chains', { participants });
    return response.data;
  },

  acceptChain: async (chainId: string): Promise<any> => {
    const response = await api.post(`/chains/${chainId}/accept`);
    return response.data;
  },

  rejectChain: async (chainId: string): Promise<any> => {
    const response = await api.post(`/chains/${chainId}/reject`);
    return response.data;
  },
};

// Team APIs
export const teamAPI = {
  createTeam: async (name: string, description?: string): Promise<any> => {
    const response = await api.post('/teams', { name, description });
    return response.data;
  },

  getUserTeams: async (): Promise<any> => {
    const response = await api.get('/teams');
    return response.data;
  },

  getTeamDetails: async (teamId: string): Promise<any> => {
    const response = await api.get(`/teams/${teamId}`);
    return response.data;
  },

  addMember: async (teamId: string, email: string): Promise<any> => {
    const response = await api.post(`/teams/${teamId}/members`, { email });
    return response.data;
  },

  removeMember: async (teamId: string, memberId: string): Promise<any> => {
    const response = await api.delete(`/teams/${teamId}/members/${memberId}`);
    return response.data;
  },

  updateMemberRole: async (teamId: string, memberId: string, role: string): Promise<any> => {
    const response = await api.patch(`/teams/${teamId}/members/${memberId}/role`, { role });
    return response.data;
  },

  createEvent: async (teamId: string, title: string, description: string, startTime: string, endTime: string): Promise<any> => {
    const response = await api.post(`/teams/${teamId}/events`, { title, description, startTime, endTime });
    return response.data;
  },

  getEvents: async (teamId: string): Promise<any> => {
    const response = await api.get(`/teams/${teamId}/events`);
    return response.data;
  },

  deleteEvent: async (teamId: string, eventId: string): Promise<any> => {
    const response = await api.delete(`/teams/${teamId}/events/${eventId}`);
    return response.data;
  },

  deleteTeam: async (teamId: string): Promise<any> => {
    const response = await api.delete(`/teams/${teamId}`);
    return response.data;
  },
};

export default api;
