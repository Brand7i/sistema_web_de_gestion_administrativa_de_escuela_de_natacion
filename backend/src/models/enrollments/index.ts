// Modelos de inscripciones
export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollmentDate: Date;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
