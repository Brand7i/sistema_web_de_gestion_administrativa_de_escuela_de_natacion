// Payments Page
import React, { useEffect, useState } from 'react';
import { Payment } from '../../types';
import { getPayments } from '../../services/api';

export function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayments();
  }, []);

  async function loadPayments() {
    try {
      const data = await getPayments();
      setPayments(data);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      <h1>Gestión de Pagos</h1>
      <p>Total de pagos: {payments.length}</p>
      {/* Agregar lista de pagos aquí */}
    </div>
  );
}

export default PaymentsPage;
