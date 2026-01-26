import { useState } from 'react';
import MapDisplay from './components/Map/Mapa.tsx';
import Dashboard from './components/Dashboard.tsx';
import Vehiculos from './components/Vehiculos.tsx';
import Estadisticas from './components/Estadisticas.tsx';
import Notificaciones from './components/Notificaciones.tsx';
import Reservar from './components/Reservar.tsx';
import './App.css';
import './components.css';

type ViewType = 'mapa' | 'dashboard' | 'vehiculos' | 'estadisticas' | 'reservas';

function App() {
  const [activeView, setActiveView] = useState<ViewType>('mapa');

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
      case 'reservas':
        return <Reservar />;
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
      {/* Barra Lateral Izquierda */}
      <aside className="sidebar">
        <div className="logo">⚡ VoltFleet</div>
        <nav>
          <ul>
            <li 
              className={activeView === 'mapa' ? 'active' : ''}
              onClick={() => setActiveView('mapa')}
            >
              📍 Mapa en vivo
            </li>
            <li 
              className={activeView === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveView('dashboard')}
            >
              📈 Dashboard
            </li>
            <li 
              className={activeView === 'vehiculos' ? 'active' : ''}
              onClick={() => setActiveView('vehiculos')}
            >
              🚗 Vehículos
            </li>
            <li 
              className={activeView === 'estadisticas' ? 'active' : ''}
              onClick={() => setActiveView('estadisticas')}
            >
              📈 Estadísticas
            </li>
            <li 
              className={activeView === 'reservas' ? 'active' : ''}
              onClick={() => setActiveView('reservas')}
            >
              📅 Reservas
            </li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <div className="admin-info">
            👤 Admin Console • Mapa
          </div>
        </header>
        
        {renderMainContent()}
      </main>

      {/* Panel Derecho */}
      <aside className="stats-panel">
        <Notificaciones />
      </aside>
    </div>
  );
}

export default App;