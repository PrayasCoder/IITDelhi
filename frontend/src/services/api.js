import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Profile API
export const getProfile = () => api.get('/profile');
export const updateProfile = (data) => api.put('/profile', data);

// Publications API
export const getPublications = () => api.get('/publications');
export const getPublication = (id) => api.get(`/publications/${id}`);
export const createPublication = (data) => api.post('/publications', data);
export const updatePublication = (id, data) => api.put(`/publications/${id}`, data);
export const deletePublication = (id) => api.delete(`/publications/${id}`);

// Education API
export const getEducation = () => api.get('/education');
export const createEducation = (data) => api.post('/education', data);
export const updateEducation = (id, data) => api.put(`/education/${id}`, data);
export const deleteEducation = (id) => api.delete(`/education/${id}`);

// Research API
export const getResearch = () => api.get('/research');
export const getResearchProject = (id) => api.get(`/research/${id}`);
export const createResearch = (data) => api.post('/research', data);
export const updateResearch = (id, data) => api.put(`/research/${id}`, data);
export const deleteResearch = (id) => api.delete(`/research/${id}`);

// Teaching API
export const getTeaching = () => api.get('/teaching');
export const createCourse = (data) => api.post('/teaching', data);
export const updateCourse = (id, data) => api.put(`/teaching/${id}`, data);
export const deleteCourse = (id) => api.delete(`/teaching/${id}`);

// Contact API
export const sendContactMessage = (data) => api.post('/contact', data);

export default api;

