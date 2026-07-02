import api from './api';

export const taskService = {
  getTasks: (params) => api.get('/tasks', { params }).then((r) => r.data),
  getTask: (id) => api.get(`/tasks/${id}`).then((r) => r.data),
  createTask: (data) => api.post('/tasks', data).then((r) => r.data),
  updateTask: (id, data) => api.put(`/tasks/${id}`, data).then((r) => r.data),
  deleteTask: (id) => api.delete(`/tasks/${id}`).then((r) => r.data),
  getStats: () => api.get('/tasks/stats/summary').then((r) => r.data),
};
