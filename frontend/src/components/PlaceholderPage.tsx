import './PlaceholderPage.css';

interface PlaceholderPageProps {
  title: string;
  description: string;
  actionLabel: string;
}

export function PlaceholderPage({ title, description, actionLabel }: PlaceholderPageProps) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-header">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <button type="button">{actionLabel}</button>
      </div>

      <div className="placeholder-grid">
        <article className="placeholder-card">
          <h3>Panel Principal</h3>
          <div className="placeholder-block large" />
          <div className="placeholder-row">
            <span className="placeholder-block" />
            <span className="placeholder-block" />
            <span className="placeholder-block" />
          </div>
        </article>

        <article className="placeholder-card">
          <h3>Resumen</h3>
          <div className="placeholder-list">
            <div className="placeholder-item" />
            <div className="placeholder-item" />
            <div className="placeholder-item" />
            <div className="placeholder-item" />
          </div>
        </article>
      </div>
    </section>
  );
}
