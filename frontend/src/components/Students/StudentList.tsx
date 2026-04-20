// StudentList Component (inside Students module)
import React from 'react';
import { Student } from '../../types';

interface StudentListProps {
  students: Student[];
}

export function StudentList({ students }: StudentListProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Teléfono</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.firstName} {student.lastName}</td>
            <td>{student.email}</td>
            <td>{student.phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;
