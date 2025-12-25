import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// User APIs
export const registerUser = (userData) => api.post('/users/register', userData);
export const loginUser = (credentials) => api.post('/users/login', credentials);
export const getProfile = () => api.get('/users/profile');
export const getAllPatients = () => api.get('/users/patients');
export const getAllDoctors = () => api.get('/users/doctors');

// Appointment APIs
export const bookAppointment = (appointmentData) => 
  api.post('/appointments/book', appointmentData);
export const getAppointments = () => api.get('/appointments');
export const getAllAppointments = () => api.get('/appointments/all');
export const cancelAppointment = (id) => api.put(`/appointments/cancel/${id}`);

export default api;
