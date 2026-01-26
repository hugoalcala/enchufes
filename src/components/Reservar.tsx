import React, { useState } from 'react';

interface Reserva {
  id: string;
  vehiculoPlaca: string;
  cargadorId: string;
  ubicacion: string;
  fechaInicio: string;
  horaInicio: string;
  duracion: number; // en horas
  estado: 'activa' | 'completada' | 'cancelada';
  propietario: string;
  tipoConector: string;
  potencia: string;
}

const Reservar: React.FC = () => {
  const [reservas, setReservas] = useState<Reserva[]>([
    {
      id: '1',
      vehiculoPlaca: 'EV-2024-001',
      cargadorId: 'CG-001',
      ubicacion: 'Plaza del Ayuntamiento',
      fechaInicio: '2026-01-26',
      horaInicio: '15:30',
      duracion: 2,
      estado: 'activa',
      propietario: 'Ana Garcia',
      tipoConector: 'Type 2',
      potencia: '22kW'
    },
    {
      id: '2',
      vehiculoPlaca: 'EV-2024-002',
      cargadorId: 'CG-005',
      ubicacion: 'Ciudad de las Artes',
      fechaInicio: '2026-01-27',
      horaInicio: '09:00',
      duracion: 3,
      estado: 'activa',
      propietario: 'Carlos Ruiz',
      tipoConector: 'CCS',
      potencia: '50kW'
    },
    {
      id: '3',
      vehiculoPlaca: 'EV-2024-003',
      cargadorId: 'CG-008',
      ubicacion: 'Puerto de Valencia',
      fechaInicio: '2026-01-25',
      horaInicio: '14:00',
      duracion: 1,
      estado: 'completada',
      propietario: 'Maria Lopez',
      tipoConector: 'Type 2',
      potencia: '11kW'
    },
    {
      id: '4',
      vehiculoPlaca: 'EV-2024-004',
      cargadorId: 'CG-010',
      ubicacion: 'Plaza de la Reina',
      fechaInicio: '2026-01-24',
      horaInicio: '11:30',
      duracion: 2,
      estado: 'cancelada',
      propietario: 'Juan Martin',
      tipoConector: 'Type 2',
      potencia: '11kW'
    },
    {
      id: '5',
      vehiculoPlaca: 'EV-2024-005',
      cargadorId: 'CG-002',
      ubicacion: 'Universidad Politecnica',
      fechaInicio: '2026-01-28',
      horaInicio: '16:00',
      duracion: 4,
      estado: 'activa',
      propietario: 'Sofia Hernandez',
      tipoConector: 'CCS',
      potencia: '50kW'
    }
  ]);

  const cancelarReserva = (id: string) => {
    setReservas(reservas.map(r => 
      r.id === id ? { ...r, estado: 'cancelada' as const } : r
    ));
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'activa': return 'var(--primary-color)';
      case 'completada': return 'var(--accent-color)';
      case 'cancelada': return 'var(--text-secondary)';
      default: return 'var(--text-secondary)';
    }
  };

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case 'activa': return '🔄';
      case 'completada': return '✅';
      case 'cancelada': return '❌';
      default: return '❓';
    }
  };

  const reservasActivas = reservas.filter(r => r.estado === 'activa').length;
  const reservasCompletadas = reservas.filter(r => r.estado === 'completada').length;
  const reservasCanceladas = reservas.filter(r => r.estado === 'cancelada').length;

  return (
    <div className="reservations-view">
      <div className="reservations-header">
        <div>
          <h2>📅 Reservas Existentes</h2>
          <p>Historial y seguimiento de todas las reservas</p>
        </div>
        <div className="header-info">
          <span className="info-badge">Para crear nuevas reservas, haz clic en el mapa 🗺️</span>
        </div>
      </div>
      
      <div className="reservations-summary">
        <div className="summary-card">
          <span className="summary-number">{reservas.length}</span>
          <span className="summary-label">Total Reservas</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">{reservasActivas}</span>
          <span className="summary-label">Activas</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">{reservasCompletadas}</span>
          <span className="summary-label">Completadas</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">{reservasCanceladas}</span>
          <span className="summary-label">Canceladas</span>
        </div>
      </div>
      
      <div className="reservations-list">
        <h3>Todas las Reservas</h3>
        <div className="reservations-grid">
          {reservas.map(reserva => (
            <div key={reserva.id} className="reservation-card">
              <div className="reservation-header">
                <div className="reservation-info">
                  <h4>{reserva.propietario}</h4>
                  <p className="vehicle-plate">{reserva.vehiculoPlaca}</p>
                </div>
                <div 
                  className="reservation-status"
                  style={{ color: getEstadoColor(reserva.estado) }}
                >
                  {getEstadoIcon(reserva.estado)} {reserva.estado}
                </div>
              </div>
              
              <div className="reservation-details">
                <div className="detail-item">
                  <span className="detail-label">📍 Ubicación:</span>
                  <span className="detail-value">{reserva.ubicacion}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">🆔 Cargador:</span>
                  <span className="detail-value">{reserva.cargadorId}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">📅 Fecha:</span>
                  <span className="detail-value">{reserva.fechaInicio}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">🕐 Hora:</span>
                  <span className="detail-value">{reserva.horaInicio}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">⏱️ Duración:</span>
                  <span className="detail-value">{reserva.duracion}h</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">🔌 Conector:</span>
                  <span className="detail-value">{reserva.tipoConector} - {reserva.potencia}</span>
                </div>
              </div>
              
              <div className="reservation-actions">
                <button className="btn-secondary">Ver Detalles</button>
                {reserva.estado === 'activa' && (
                  <button 
                    className="btn-danger"
                    onClick={() => cancelarReserva(reserva.id)}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reservar;