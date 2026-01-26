import { useState } from 'react';
import './App.css';
import './components.css';

type ViewType = 'mapa' | 'dashboard' | 'vehiculos' | 'estadisticas' | 'reservas' | 'cuestionario';

function App() {
  const [activeView, setActiveView] = useState<ViewType>('mapa');

  const renderMainContent = () => {
    switch (activeView) {
      case 'mapa':
      default:
        return (
          <div className="map-container-area">
            <h1>🗺️ Mapa funcionando</h1>
            <p>El mapa está aquí</p>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      {/* Barra Lateral Izquierda (Mockup: VoltFleet) */}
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
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <div className="admin-info">
            👤 Admin Console • {activeView.charAt(0).toUpperCase() + activeView.slice(1)}
          </div>
        </header>
        
        {renderMainContent()}
      </main>

      {/* Panel Derecho: Notificaciones */}
      <aside className="stats-panel">
        <h3>🔔 Notificaciones</h3>
        <p>Sistema funcionando correctamente</p>
      </aside>
    </div>
  );
}

export default App;