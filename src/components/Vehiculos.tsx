import React, { useState } from 'react';

interface Vehiculo {
  id: string;
  placa: string;
  modelo: string;
  propietario: string;
  bateria: number;
  estado: 'cargando' | 'completo' | 'desconectado';
  ubicacion: string;
  tiempoRestante?: string;
}

const Vehiculos: React.FC = () => {
  const [vehiculos] = useState<Vehiculo[]>([
    {
      id: '1',
      placa: 'EV-2024-001',
      modelo: 'Tesla Model 3',
      propietario: 'Ana Garcia',
      bateria: 85,
      estado: 'cargando',
      ubicacion: 'Plaza del Ayuntamiento',
      tiempoRestante: '25 min'
    },
    {
      id: '2',
      placa: 'EV-2024-002',
      modelo: 'Nissan Leaf',
      propietario: 'Carlos Ruiz',
      bateria: 100,
      estado: 'completo',
      ubicacion: 'Ciudad de las Artes'
    },
    {
      id: '3',
      placa: 'EV-2024-003',
      modelo: 'BMW i3',
      propietario: 'Maria Lopez',
      bateria: 45,
      estado: 'cargando',
      ubicacion: 'Puerto de Valencia',
      tiempoRestante: '1h 15min'
    },
    {
      id: '4',
      placa: 'EV-2024-004',
      modelo: 'Hyundai Ioniq',
      propietario: 'Juan Martin',
      bateria: 20,
      estado: 'desconectado',
      ubicacion: 'Universidad Politecnica'
    }
  ]);

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'cargando': return 'var(--accent-color)';
      case 'completo': return 'var(--primary-color)';
      case 'desconectado': return 'var(--text-secondary)';
      default: return 'var(--text-secondary)';
    }
  };

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case 'cargando': return 'CARGANDO';
      case 'completo': return 'COMPLETO';
      case 'desconectado': return '⏸️';
      default: return '❓';
    }
  };

  return (
    <div className="vehicles-view">
      <div className="vehicles-header">
        <h2>🚗 Gestion de Vehiculos</h2>
        <p>Control y monitoreo de vehiculos electricos</p>
        <button className="btn-primary">+ Registrar Nuevo Vehiculo</button>
      </div>
      
      <div className="vehicles-summary">
        <div className="summary-card">
          <span className="summary-number">4</span>
          <span className="summary-label">Total Registrados</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">2</span>
          <span className="summary-label">Cargando Ahora</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">1</span>
          <span className="summary-label">Carga Completa</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">1</span>
          <span className="summary-label">Desconectados</span>
        </div>
      </div>
      
      <div className="vehicles-list">
        <h3>Lista de Vehiculos</h3>
        <div className="vehicles-grid">
          {vehiculos.map(vehiculo => (
            <div key={vehiculo.id} className="vehicle-card">
              <div className="vehicle-header">
                <div className="vehicle-info">
                  <h4>{vehiculo.modelo}</h4>
                  <p className="vehicle-plate">{vehiculo.placa}</p>
                </div>
                <div 
                  className="vehicle-status"
                  style={{ color: getEstadoColor(vehiculo.estado) }}
                >
                  {getEstadoIcon(vehiculo.estado)} {vehiculo.estado}
                </div>
              </div>
              
              <div className="vehicle-details">
                <div className="detail-item">
                  <span className="detail-label">Propietario:</span>
                  <span className="detail-value">{vehiculo.propietario}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Ubicacion:</span>
                  <span className="detail-value">{vehiculo.ubicacion}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Bateria:</span>
                  <span className="detail-value">{vehiculo.bateria}%</span>
                </div>
                {vehiculo.tiempoRestante && (
                  <div className="detail-item">
                    <span className="detail-label">Tiempo restante:</span>
                    <span className="detail-value">{vehiculo.tiempoRestante}</span>
                  </div>
                )}
              </div>
              
              <div className="battery-indicator">
                <div className="battery-bar">
                  <div 
                    className="battery-fill"
                    style={{ 
                      width: `${vehiculo.bateria}%`,
                      backgroundColor: vehiculo.bateria > 80 ? 'var(--primary-color)' : 
                                     vehiculo.bateria > 50 ? 'var(--accent-color)' : 
                                     'var(--danger-color)'
                    }}
                  ></div>
                </div>
              </div>
              
              <div className="vehicle-actions">
                <button className="btn-secondary">Ver Detalles</button>
                <button className="btn-primary">Enviar Notificacion</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Vehiculos;