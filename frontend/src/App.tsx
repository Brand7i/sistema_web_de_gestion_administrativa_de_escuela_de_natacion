import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MainLayout from './components/Layout/MainLayout';
import { AppProvider, useAppContext } from './context/AppContext';
import CoursesPage from './pages/Courses';
import DashboardPage from './pages/Dashboard';
import EnrollmentsPage from './pages/Enrollments';
import LoginPage from './pages/Login';
import PaymentsPage from './pages/Payments';
import ReportsPage from './pages/Reports';
import SettingsPage from './pages/Settings';
import StudentsPage from './pages/Students';
import './App.css';

function AppRoutes() {
  const { isAuthenticated } = useAppContext();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/enrollments" element={<EnrollmentsPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<div>404 - Página no encontrada</div>} />
      </Routes>
    </MainLayout>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}

export default App;
