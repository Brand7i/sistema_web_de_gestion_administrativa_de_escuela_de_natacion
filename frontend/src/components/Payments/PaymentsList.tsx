// Pagos Component
import React from 'react';
import { Payment } from '../../types';

interface PaymentsListProps {
  payments: Payment[];
}

export function PaymentsList({ payments }: PaymentsListProps) {
  return (
    <div>
      {payments.map((payment) => (
        <div key={payment.id}>
          <p>Monto: ${payment.amount}</p>
          <p>Estado: {payment.status}</p>
          <p>Fecha: {new Date(payment.paymentDate).toLocaleDateString('es-ES')}</p>
        </div>
      ))}
    </div>
  );
}

export default PaymentsList;
