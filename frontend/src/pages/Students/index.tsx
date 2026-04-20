// Students Page
import React, { useEffect, useState } from 'react';
import { Student } from '../../types';
import { getStudents } from '../../services/api';

export function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError('Error loading students');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>Gestión de Estudiantes</h1>
      <p>Total de estudiantes: {students.length}</p>
      {/* Agregar lista de estudiantes aquí */}
    </div>
  );
}

export default StudentsPage;
