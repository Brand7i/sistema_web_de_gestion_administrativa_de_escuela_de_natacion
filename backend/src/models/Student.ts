// Ejemplo de modelo para Estudiante
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export class StudentModel {
  // Métodos para interactuar con la BD
}
