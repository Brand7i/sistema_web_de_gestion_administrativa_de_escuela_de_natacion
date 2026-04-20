// Cursos Component
import React from 'react';
import { Course } from '../../types';

interface CoursesListProps {
  courses: Course[];
}

export function CoursesList({ courses }: CoursesListProps) {
  return (
    <div>
      {courses.map((course) => (
        <div key={course.id}>
          <h3>{course.name}</h3>
          <p>Nivel: {course.level}</p>
          <p>Capacidad: {course.capacity}</p>
        </div>
      ))}
    </div>
  );
}

export default CoursesList;
