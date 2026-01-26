import { useState } from 'react';
import MapDisplay from './components/Map/Mapa.tsx';
import Dashboard from './components/Dashboard.tsx';
import Vehiculos from './components/Vehiculos.tsx';
import Estadisticas from './components/Estadisticas.tsx';
import Notificaciones from './components/Notificaciones.tsx';
import { ReservasProvider } from './context/ReservasContext.tsx';
import './App.css';
import './components.css';

type ViewType = 'mapa' | 'dashboard' | 'vehiculos' | 'estadisticas';

function App() {
  const [activeView, setActiveView] = useState<ViewType>('mapa');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleViewChange = (view: ViewType) => {
    setActiveView(view);
    setMobileMenuOpen(false); // Cerrar menú en móvil después de seleccionar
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
    <ReservasProvider>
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
    </ReservasProvider>
  );
}

export default App;