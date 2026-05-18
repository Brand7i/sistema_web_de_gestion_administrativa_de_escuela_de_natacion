import './Dashboard.css';

const stats = [
  { title: 'Total Estudiantes', value: '0', trend: 'Sin registros por ahora', kind: 'students' },
  { title: 'Cursos Activos', value: '0', trend: 'Sin cursos creados', kind: 'courses' },
  { title: 'Inscripciones', value: '0', trend: 'Sin inscripciones registradas', kind: 'enrollments' },
  { title: 'Ingresos Mes', value: '$0', trend: 'Sin pagos registrados', kind: 'payments' },
];

function StatIcon({ kind }: { kind: string }) {
  if (kind === 'payments') {
    return <svg viewBox="0 0 24 24"><path d="M12 3v18M16.5 7.5c0-1.9-1.8-3-4.5-3-2.4 0-4 1.1-4 3 0 4.8 9 1.7 9 6 0 1.8-1.4 3.5-4.5 3.5-2.9 0-4.5-1.4-4.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>;
  }

  if (kind === 'courses') {
    return <svg viewBox="0 0 24 24"><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h11v16H7a2.5 2.5 0 0 0-2.5 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" /><path d="M18 19V3" fill="none" stroke="currentColor" strokeWidth="1.9" /></svg>;
  }

  if (kind === 'enrollments') {
    return <svg viewBox="0 0 24 24"><rect x="6" y="5" width="12" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="M9 5.5h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v.5a1 1 0 0 0 1 1Z" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="M9 10h6M9 14h6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>;
  }

  return <svg viewBox="0 0 24 24"><path d="M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="M15.5 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="M3.5 19c0-2.5 2.6-4.5 5-4.5s5 2 5 4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /><path d="M12.5 18.5c.5-1.8 2.3-3.2 4.4-3.2 2.1 0 3.8 1.1 4.1 3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>;
}

export function DashboardPage() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-stats">
        {stats.map((item) => (
          <article key={item.title} className="dashboard-card stat-card">
            <div className="stat-icon"><StatIcon kind={item.kind} /></div>
            <p>{item.title}</p>
            <strong>{item.value}</strong>
            <span>{item.trend}</span>
            <div className="card-orbit" aria-hidden="true" />
          </article>
        ))}
      </section>

      <section className="dashboard-visuals">
        <article className="dashboard-card chart-card">
          <div className="card-header">
            <h3>Evolución de Inscripciones</h3>
            <span className="chart-action muted">0</span>
          </div>
          <div className="line-chart">
            <div className="chart-grid" />
            <svg viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d9ebf8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#d9ebf8" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              <path d="M0 220 L600 220 L600 260 L0 260 Z" fill="url(#areaFill)" />
              <path d="M0 220 L600 220" fill="none" stroke="#b8d4e8" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <div className="chart-labels">
              <span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span><span>May</span><span>Jun</span>
            </div>
          </div>
        </article>

        <article className="dashboard-card chart-card">
          <div className="card-header">
            <h3>Estudiantes por Nivel</h3>
            <span className="calendar-icon">0</span>
          </div>
          <div className="bar-chart">
            <div className="bars">
              <div className="bar-item"><div className="bar empty" style={{ height: '0%' }} /><span>Principiante</span></div>
              <div className="bar-item"><div className="bar empty" style={{ height: '0%' }} /><span>Intermedio</span></div>
              <div className="bar-item"><div className="bar empty" style={{ height: '0%' }} /><span>Avanzado</span></div>
            </div>
          </div>
        </article>
      </section>

      <section className="dashboard-card activity-card">
        <h3>Actividad Reciente</h3>
        <div className="activity-empty">
          <strong>No hay actividad registrada</strong>
          <p>Cuando empieces a crear estudiantes, cursos, inscripciones o pagos, aparecerán aquí.</p>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
