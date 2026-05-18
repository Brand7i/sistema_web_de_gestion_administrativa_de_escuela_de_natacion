import { FormEvent, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import './Login.css';

export function LoginPage() {
  const { appName, login } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isValid = login(email, password, remember);

    if (!isValid) {
      setError('Ingresa tu correo y contraseña para continuar.');
      return;
    }

    setError('');
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-logo" aria-hidden="true">
            <svg viewBox="0 0 64 64" className="login-logo-svg" role="presentation">
              <path
                d="M16 21c3 3 9 3 12 0s9-3 12 0 9 3 12 0"
                fill="none"
                stroke="white"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M16 31c3 3 9 3 12 0s9-3 12 0 9 3 12 0"
                fill="none"
                stroke="white"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M16 41c3 3 9 3 12 0s9-3 12 0 9 3 12 0"
                fill="none"
                stroke="white"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1>{appName}</h1>
          <p>Sistema de Gestión de Escuela de Natación</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Correo Electrónico</label>
          <div className="input-shell">
            <svg viewBox="0 0 24 24" className="input-icon" role="presentation">
              <path
                d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="m5.5 7 6.5 5 6.5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              id="email"
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <label htmlFor="password">Contraseña</label>
          <div className="input-shell">
            <svg viewBox="0 0 24 24" className="input-icon" role="presentation">
              <path
                d="M7.5 11V8.75a4.5 4.5 0 0 1 9 0V11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <rect
                x="5"
                y="11"
                width="14"
                height="10"
                rx="2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <div className="login-options">
            <label className="remember-row">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              <span>Recordarme</span>
            </label>
            <a href="/">¿Olvidaste tu contraseña?</a>
          </div>

          {error ? <p className="login-error">{error}</p> : null}

          <button type="submit" className="login-submit">
            Iniciar Sesión
          </button>
        </form>

        <p className="login-footer">
          &copy; 2026 {appName}. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
