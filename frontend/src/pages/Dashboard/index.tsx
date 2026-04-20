// Dashboard Page
import React, { useEffect, useState } from 'react';
import './Dashboard.css';

export function DashboardPage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    totalEnrollments: 0,
  });

  useEffect(() => {
    // TODO: Fetch dashboard statistics
    setStats({
      totalStudents: 0,
      totalCourses: 0,
      totalEnrollments: 0,
    });
  }, []);

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Estudiantes</h3>
          <p className="stat-value">{stats.totalStudents}</p>
        </div>
        <div className="stat-card">
          <h3>Cursos</h3>
          <p className="stat-value">{stats.totalCourses}</p>
        </div>
        <div className="stat-card">
          <h3>Inscripciones</h3>
          <p className="stat-value">{stats.totalEnrollments}</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
