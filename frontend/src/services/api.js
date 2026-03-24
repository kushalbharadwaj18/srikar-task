import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  verify: () => api.get('/auth/verify')
};

// Program endpoints
export const programAPI = {
  list: () => api.get('/programs'),
  get: (id) => api.get(`/programs/${id}`),
  create: (data) => api.post('/programs', data),
  update: (id, data) => api.put(`/programs/${id}`, data),
  addMilestone: (id, data) => api.post(`/programs/${id}/milestones`, data),
  addTeamMember: (id, data) => api.post(`/programs/${id}/team`, data)
};

// Production endpoints
export const productionAPI = {
  list: () => api.get('/production'),
  get: (id) => api.get(`/production/${id}`),
  create: (data) => api.post('/production', data),
  update: (id, data) => api.put(`/production/${id}`, data),
  dashboard: () => api.get('/production/dashboard/summary')
};

// Quality endpoints
export const qualityAPI = {
  list: (filters) => api.get('/quality', { params: filters }),
  get: (id) => api.get(`/quality/${id}`),
  create: (data) => api.post('/quality', data),
  update: (id, data) => api.put(`/quality/${id}`, data),
  addCorrectiveAction: (id, data) => api.post(`/quality/${id}/corrective-actions`, data)
};

// Supply Chain endpoints
export const supplyChainAPI = {
  list: (filters) => api.get('/supply-chain', { params: filters }),
  get: (id) => api.get(`/supply-chain/${id}`),
  create: (data) => api.post('/supply-chain', data),
  update: (id, data) => api.put(`/supply-chain/${id}`, data),
  inventorySummary: () => api.get('/supply-chain/inventory/summary')
};

// After-Sales endpoints
export const afterSalesAPI = {
  list: (filters) => api.get('/after-sales', { params: filters }),
  get: (id) => api.get(`/after-sales/${id}`),
  create: (data) => api.post('/after-sales', data),
  update: (id, data) => api.put(`/after-sales/${id}`, data),
  rmaSummary: () => api.get('/after-sales/rma/summary')
};

// Collaboration endpoints
export const collaborationAPI = {
  list: (filters) => api.get('/collaboration', { params: filters }),
  search: (query) => api.post('/collaboration/search', { query }),
  create: (data) => api.post('/collaboration', data),
  addMessage: (id, data) => api.post(`/collaboration/${id}/messages`, data),
  listDocuments: () => api.get('/collaboration/documents'),
  createDocument: (data) => api.post('/collaboration/documents', data)
};

// Analytics endpoints
export const analyticsAPI = {
  executiveDashboard: () => api.get('/analytics/executive-dashboard'),
  programDashboard: (programId) => api.get(`/analytics/program/${programId}`),
  qualityAnalytics: () => api.get('/analytics/quality/analytics')
};

// User endpoints
export const userAPI = {
  list: () => api.get('/users'),
  getProfile: () => api.get('/users/profile'),
  get: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data)
};

export default api;
