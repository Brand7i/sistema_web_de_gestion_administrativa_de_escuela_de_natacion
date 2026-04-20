// Enrollments Page
import React, { useEffect, useState } from 'react';
import { Enrollment } from '../../types';
import { getEnrollments } from '../../services/api';

export function EnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEnrollments();
  }, []);

  async function loadEnrollments() {
    try {
      const data = await getEnrollments();
      setEnrollments(data);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      <h1>Gestión de Inscripciones</h1>
      <p>Total de inscripciones: {enrollments.length}</p>
      {/* Agregar lista de inscripciones aquí */}
    </div>
  );
}

export default EnrollmentsPage;
