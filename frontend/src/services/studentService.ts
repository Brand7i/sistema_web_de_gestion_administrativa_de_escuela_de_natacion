// Servicio API para consumir datos del backend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchStudents() {
  const response = await fetch(`${API_URL}/students`);
  if (!response.ok) throw new Error('Failed to fetch students');
  return response.json();
}

export async function createStudent(data: any) {
  const response = await fetch(`${API_URL}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create student');
  return response.json();
}
