// Layout Principal
import { ReactNode } from 'react';
import './MainLayout.css';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="main-layout">
      <header className="header">
        <div className="container">
          <h1>Swimming School</h1>
          <nav className="nav">
            <ul>
              <li><a href="/">Dashboard</a></li>
              <li><a href="/students">Estudiantes</a></li>
              <li><a href="/courses">Cursos</a></li>
              <li><a href="/enrollments">Inscripciones</a></li>
              <li><a href="/payments">Pagos</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Swimming School. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
