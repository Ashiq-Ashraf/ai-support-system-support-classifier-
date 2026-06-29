import axios from 'axios';

const API_BASE = '/api';

// Public API - no auth needed
export const publicApi = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Admin API - with auth token
export const adminApi = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Inject admin token from localStorage
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Ticket submission (public)
export const submitTicket = (data) => publicApi.post('/tickets', data);

// Admin endpoints
export const getTickets = (params) => adminApi.get('/tickets', { params });
export const getTicket = (id) => adminApi.get(`/tickets/${id}`);
export const updateTicketStatus = (id, status) => adminApi.patch(`/tickets/${id}/status`, { status });
export const deleteTicket = (id) => adminApi.delete(`/tickets/${id}`);
export const getStats = () => adminApi.get('/tickets/stats');
