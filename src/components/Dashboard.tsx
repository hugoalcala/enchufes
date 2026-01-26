import React from 'react';
import MapDisplay from './Map/Mapa';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-view">
      <div className="dashboard-header">
        <h2>📊 Dashboard Principal</h2>
        <p>Vista general del sistema de carga</p>
      </div>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>⚡ Actividad en Tiempo Real</h3>
          </div>
          <div className="card-content">
            <div className="realtime-stats">
              <div className="stat-item">
                <span className="stat-label">Sesiones Activas</span>
                <span className="stat-value">24</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Energía Suministrada Hoy</span>
                <span className="stat-value">1,247 kWh</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Eficiencia de Red</span>
                <span className="stat-value">98.5%</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="card-header">
            <h3>🔋 Estado de Cargadores</h3>
          </div>
          <div className="card-content">
            <div className="charger-status">
              <div className="status-item available">
                <span className="status-dot"></span>
                <span>Disponibles: 8</span>
              </div>
              <div className="status-item occupied">
                <span className="status-dot"></span>
                <span>En Uso: 4</span>
              </div>
              <div className="status-item maintenance">
                <span className="status-dot"></span>
                <span>Mantenimiento: 0</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="dashboard-card full-width">
          <div className="card-header">
            <h3>📍 Mapa de Red</h3>
          </div>
          <div className="card-content">
            <div className="mini-map">
              <MapDisplay />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;