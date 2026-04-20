// API Service
import { ENDPOINTS } from '../../constants';
import { Student, Course, Payment, Enrollment } from '../../types';

// Students API
export async function getStudents(): Promise<Student[]> {
  const response = await fetch(ENDPOINTS.STUDENTS);
  if (!response.ok) throw new Error('Failed to fetch students');
  return response.json();
}

export async function getStudentById(id: string): Promise<Student> {
  const response = await fetch(`${ENDPOINTS.STUDENTS}/${id}`);
  if (!response.ok) throw new Error('Failed to fetch student');
  return response.json();
}

export async function createStudent(data: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<Student> {
  const response = await fetch(ENDPOINTS.STUDENTS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create student');
  return response.json();
}

export async function updateStudent(id: string, data: Partial<Student>): Promise<Student> {
  const response = await fetch(`${ENDPOINTS.STUDENTS}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update student');
  return response.json();
}

export async function deleteStudent(id: string): Promise<void> {
  const response = await fetch(`${ENDPOINTS.STUDENTS}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete student');
}

// Courses API
export async function getCourses(): Promise<Course[]> {
  const response = await fetch(ENDPOINTS.COURSES);
  if (!response.ok) throw new Error('Failed to fetch courses');
  return response.json();
}

// Payments API
export async function getPayments(): Promise<Payment[]> {
  const response = await fetch(ENDPOINTS.PAYMENTS);
  if (!response.ok) throw new Error('Failed to fetch payments');
  return response.json();
}

// Enrollments API
export async function getEnrollments(): Promise<Enrollment[]> {
  const response = await fetch(ENDPOINTS.ENROLLMENTS);
  if (!response.ok) throw new Error('Failed to fetch enrollments');
  return response.json();
}
