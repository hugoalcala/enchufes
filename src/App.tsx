import MapDisplay from './components/Map/Mapa.tsx';
import Estadisticas from './components/Estadisticas.tsx';
import Notificaciones from './components/Notificaciones.tsx';
import './App.css';
import './components.css';

function App() {
  return (
    <div className="dashboard-container">
      {/* Barra Lateral Izquierda (Mockup: VoltFleet) */}
      <aside className="sidebar">
        <div className="logo">⚡ VoltFleet</div>
        <nav>
          <ul>
            <li className="active">Mapa en vivo</li>
            <li>Dashboard</li>
            <li>Vehículos</li>
            <li>Estadísticas</li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <input type="text" placeholder="Buscar cargador..." />
          <div className="admin-info">Admin Console</div>
        </header>
        
        <div className="map-container-area">
          <MapDisplay />
        </div>
      </main>

      {/* Panel Derecho: Resumen de Energía */}
      <aside className="stats-panel">
        <Estadisticas />
        
        <div style={{ marginTop: '2rem' }}>
          <Notificaciones />
        </div>
      </aside>
    </div>
  );
}

export default App;