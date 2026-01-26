import { useState } from 'react';
import MapDisplay from './components/Map/Mapa.tsx';
import Dashboard from './components/Dashboard.tsx';
import Vehiculos from './components/Vehiculos.tsx';
import Estadisticas from './components/Estadisticas.tsx';
import Notificaciones from './components/Notificaciones.tsx';
import LoginForm from './components/LoginForm.tsx';
import GestionUsuarios from './components/GestionUsuarios.tsx';
import ReportesEstadisticas from './components/ReportesEstadisticas.tsx';
import { ReservasProvider } from './context/ReservasContext.tsx';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import './App.css';
import './components.css';
import './auth.css';

type ViewType = 'mapa' | 'dashboard' | 'vehiculos' | 'estadisticas' | 'usuarios' | 'reportes';

const AppContent: React.FC = () => {
  const { isAuthenticated, usuario, logout, hasRole } = useAuth();
  const [activeView, setActiveView] = useState<ViewType>('mapa');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleViewChange = (view: ViewType) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      logout();
    }
  };

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'vehiculos':
        return <Vehiculos />;
      case 'estadisticas':
        return (
          <div className="estadisticas-view">
            <div className="view-header">
              <h2>📈 Estadísticas Detalladas</h2>
              <p>Análisis completo del sistema de carga</p>
            </div>
            <Estadisticas />
          </div>
        );
      case 'usuarios':
        return <GestionUsuarios />;
      case 'reportes':
        return <ReportesEstadisticas />;
      case 'mapa':
      default:
        return (
          <div className="map-container-area">
            <MapDisplay />
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      {/* Botón de menú móvil */}
      <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      {/* Overlay para móvil */}
      {mobileMenuOpen && <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)}></div>}

      {/* Barra Lateral Izquierda */}
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="logo">⚡ VoltFleet</div>
        
        <div className="user-info">
          <div className="user-avatar">👤</div>
          <div className="user-details">
            <div className="user-name">{usuario?.nombre}</div>
            <div className="user-role">{usuario?.rol}</div>
          </div>
          <button className="btn-logout" onClick={handleLogout}>🚐</button>
        </div>

        <nav>
          <ul>
            <li 
              className={activeView === 'mapa' ? 'active' : ''}
              onClick={() => handleViewChange('mapa')}
            >
              📍 Mapa en vivo
            </li>
            <li 
              className={activeView === 'dashboard' ? 'active' : ''}
              onClick={() => handleViewChange('dashboard')}
            >
              📈 Dashboard
            </li>
            <li 
              className={activeView === 'vehiculos' ? 'active' : ''}
              onClick={() => handleViewChange('vehiculos')}
            >
              🚗 Vehículos
            </li>
            <li 
              className={activeView === 'estadisticas' ? 'active' : ''}
              onClick={() => handleViewChange('estadisticas')}
            >
              📈 Estadísticas
            </li>
            {(hasRole('admin') || hasRole('operador')) && (
              <li 
                className={activeView === 'reportes' ? 'active' : ''}
                onClick={() => handleViewChange('reportes')}
              >
                📄 Reportes
              </li>
            )}
            {hasRole('admin') && (
              <li 
                className={activeView === 'usuarios' ? 'active' : ''}
                onClick={() => handleViewChange('usuarios')}
              >
                👥 Usuarios
              </li>
            )}
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        {renderMainContent()}
      </main>

      {/* Panel Derecho - Oculto en móvil */}
      <aside className="stats-panel">
        <Notificaciones />
      </aside>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ReservasProvider>
        <AppContent />
      </ReservasProvider>
    </AuthProvider>
  );
}

export default App;