import api from './api';

export const getAllContent = (params) => api.get('/content', { params });
export const getContentById = (id) => api.get(`/content/${id}`);
export const getFilters = () => api.get('/content/filters');