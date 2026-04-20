// Custom Hook para obtener estudiantes
import { useState, useEffect } from 'react';

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch students logic
    setLoading(false);
  }, []);

  return { students, loading, error };
}
