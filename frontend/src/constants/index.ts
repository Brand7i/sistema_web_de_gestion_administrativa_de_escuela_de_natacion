// Constantes de la aplicación
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ENDPOINTS = {
  STUDENTS: `${API_BASE_URL}/v1/students`,
  COURSES: `${API_BASE_URL}/v1/courses`,
  PAYMENTS: `${API_BASE_URL}/v1/payments`,
  ENROLLMENTS: `${API_BASE_URL}/v1/enrollments`,
};

export const STATUS_CODES = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
  COMPLETED: 'completed',
};
