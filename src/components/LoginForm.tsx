import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.tsx';

const LoginForm: React.FC = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(formData.email, formData.password);
      if (!success) {
        setError('Credenciales incorrectas o usuario inactivo');
      }
    } catch (err) {
      setError('Error de conexión. Intenta nuevamente.');
    }

    setLoading(false);
  };

  const usuariosDemo = [
    { email: 'admin@voltfleet.com', rol: 'Administrador', password: 'admin123' },
    { email: 'carlos@voltfleet.com', rol: 'Operador', password: 'op123' },
    { email: 'ana@example.com', rol: 'Usuario', password: 'user123' }
  ];

  return (
    <div className="login-overlay">
      <div className="login-container">
        <div className="login-header">
          <h1>⚡ VoltFleet</h1>
          <p>Sistema de Gestión de Carga Eléctrica</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>📧 Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="usuario@ejemplo.com"
              required
            />
          </div>

          <div className="form-group">
            <label>🔐 Contraseña</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Tu contraseña"
              required
            />
          </div>

          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? '🔄 Iniciando sesión...' : '🚀 Iniciar Sesión'}
          </button>
        </form>

        <div className="demo-credentials">
          <h3>👥 Credenciales de Demostración:</h3>
          <div className="credentials-grid">
            {usuariosDemo.map((user, index) => (
              <div 
                key={index} 
                className="credential-card"
                onClick={() => setFormData({ email: user.email, password: user.password })}
              >
                <div className="credential-role">{user.rol}</div>
                <div className="credential-email">{user.email}</div>
                <div className="credential-password">🔑 {user.password}</div>
              </div>
            ))}
          </div>
          <small>Haz clic en cualquier tarjeta para usar esas credenciales</small>
        </div>

        <div className="login-features">
          <div className="feature">
            <span className="feature-icon">🔒</span>
            <span>Autenticación Segura</span>
          </div>
          <div className="feature">
            <span className="feature-icon">👥</span>
            <span>Gestión de Roles</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📱</span>
            <span>Acceso Multiplataforma</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;