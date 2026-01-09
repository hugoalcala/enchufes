import MapDisplay from './components/Map/Mapa.tsx';
import './App.css';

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
        <h3>Resumen de Energía</h3>
        <div className="stat-card">
          <span>Consumo Total</span>
          <strong>482.5 kWh</strong>
        </div>
        <div className="stat-card">
          <span>CO2 Ahorrado</span>
          <strong>1,204 kg</strong>
        </div>
      </aside>
    </div>
  );
}

export default App;