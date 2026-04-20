// Courses Page
import React, { useEffect, useState } from 'react';
import { Course } from '../../types';
import { getCourses } from '../../services/api';

export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  async function loadCourses() {
    try {
      const data = await getCourses();
      setCourses(data);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      <h1>Gestión de Cursos</h1>
      <p>Total de cursos: {courses.length}</p>
      {/* Agregar lista de cursos aquí */}
    </div>
  );
}

export default CoursesPage;
