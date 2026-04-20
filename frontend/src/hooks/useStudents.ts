// Custom Hook para obtener estudiantes
import { useState, useEffect } from 'react';
import { Student } from '../types';
import { getStudents } from '../services/api';

export function useStudents() {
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

  return { students, loading, error, refetch: loadStudents };
}

export default useStudents;
