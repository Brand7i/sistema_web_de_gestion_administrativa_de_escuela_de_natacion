import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './components/Layout/MainLayout';
import DashboardPage from './pages/Dashboard';
import StudentsPage from './pages/Students';
import CoursesPage from './pages/Courses';
import EnrollmentsPage from './pages/Enrollments';
import PaymentsPage from './pages/Payments';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/enrollments" element={<EnrollmentsPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="*" element={<div>404 - Página no encontrada</div>} />
          </Routes>
        </MainLayout>
      </Router>
    </AppProvider>
  );
}

export default App;
