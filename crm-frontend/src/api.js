import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getLeads = () => api.get('/leads/');
export const getLead = (id) => api.get(`/leads/${id}/`);
export const createLead = (data) => api.post('/leads/', data);
export const updateLead = (id, data) => api.put(`/leads/${id}/`, data);
export const assignLead = (id, agentId) => api.put(`/leads/${id}/assign/`, { agent_id: agentId });
export const updateLeadStage = (id, stage) => api.put(`/leads/${id}/stage/`, { stage });

export const getVisits = () => api.get('/visits/');
export const createVisit = (data) => api.post('/visits/', data);
export const updateVisit = (id, data) => api.put(`/visits/${id}/`, data);

export const getAgents = () => api.get('/agents/');

export const getDashboard = () => api.get('/dashboard');

export default api;
