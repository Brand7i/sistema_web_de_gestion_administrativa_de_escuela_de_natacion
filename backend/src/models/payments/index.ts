// Modelos de pagos
export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  paymentDate: Date;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
