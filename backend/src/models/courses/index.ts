// Modelos de cursos
export interface Course {
  id: string;
  name: string;
  level: string;
  description: string;
  capacity: number;
  createdAt: Date;
  updatedAt: Date;
}
