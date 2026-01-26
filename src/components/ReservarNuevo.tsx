import React from 'react';
import { useReservas } from '../context/ReservasContext.tsx';

const Reservar: React.FC = () => {
  const { reservas, cancelarReserva } = useReservas();

  const handleCancelar = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres cancelar esta reserva?')) {
      cancelarReserva(id);
      alert('🚫 Reserva cancelada exitosamente');
    }
  };

  const formatearFecha = (fecha: string) => {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const reservasActivas = reservas.filter(r => r.estado === 'activa');
  const reservasCompletadas = reservas.filter(r => r.estado === 'completada');
  const reservasCanceladas = reservas.filter(r => r.estado === 'cancelada');

  const renderReserva = (reserva: any, mostrarCancelar = false) => (
    <div key={reserva.id} className={`reserva-card ${reserva.estado}`}>
      <div className="reserva-header">
        <div className="reserva-id">
          <span className="id-label">🆔 #{reserva.id.split('_')[1]?.substring(0, 8) || reserva.id.substring(0, 8)}</span>
          <span className={`status-badge ${reserva.estado}`}>
            {reserva.estado === 'activa' && '🟢 Activa'}
            {reserva.estado === 'completada' && '✅ Completada'}
            {reserva.estado === 'cancelada' && '🚫 Cancelada'}
          </span>
        </div>
        
        <div className="reserva-date">
          <span className="date-text">{formatearFecha(reserva.fecha)}</span>
          <span className="time-text">{reserva.horaInicio} - {reserva.duracion}h</span>
        </div>
      </div>

      <div className="reserva-details">
        <div className="detail-group">
          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <div className="detail-content">
              <span className="detail-label">Cargador</span>
              <span className="detail-value">{reserva.cargadorNombre}</span>
            </div>
          </div>

          <div className="detail-item">
            <span className="detail-icon">👤</span>
            <div className="detail-content">
              <span className="detail-label">Propietario</span>
              <span className="detail-value">{reserva.propietario}</span>
            </div>
          </div>
        </div>

        <div className="detail-group">
          <div className="detail-item">
            <span className="detail-icon">🚗</span>
            <div className="detail-content">
              <span className="detail-label">Vehículo</span>
              <span className="detail-value">{reserva.marca} {reserva.modelo} ({reserva.vehiculoPlaca})</span>
            </div>
          </div>

          <div className="detail-item">
            <span className="detail-icon">💰</span>
            <div className="detail-content">
              <span className="detail-label">Costo Total</span>
              <span className="detail-value">{reserva.costoTotal}€</span>
            </div>
          </div>
        </div>

        <div className="detail-group">
          <div className="detail-item">
            <span className="detail-icon">⚡</span>
            <div className="detail-content">
              <span className="detail-label">Tipo</span>
              <span className="detail-value">{reserva.tipoRecarga}</span>
            </div>
          </div>

          <div className="detail-item">
            <span className="detail-icon">📞</span>
            <div className="detail-content">
              <span className="detail-label">Contacto</span>
              <span className="detail-value">{reserva.telefono}</span>
            </div>
          </div>
        </div>

        {reserva.serviciosAdicionales && reserva.serviciosAdicionales.length > 0 && (
          <div className="servicios-adicionales">
            <span className="detail-icon">🔧</span>
            <div className="detail-content">
              <span className="detail-label">Servicios adicionales</span>
              <span className="detail-value">{reserva.serviciosAdicionales.join(', ')}</span>
            </div>
          </div>
        )}
      </div>

      {mostrarCancelar && (
        <div className="reserva-actions">
          <button 
            className="btn-cancel" 
            onClick={() => handleCancelar(reserva.id)}
          >
            🚫 Cancelar Reserva
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="reservar-container">
      <div className="view-header">
        <h2>📅 Gestión de Reservas</h2>
        <p>Administra tus reservas de carga eléctrica</p>
      </div>

      <div className="reservas-stats">
        <div className="stat-card">
          <div className="stat-icon">🟢</div>
          <div className="stat-content">
            <span className="stat-number">{reservasActivas.length}</span>
            <span className="stat-label">Reservas Activas</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <span className="stat-number">{reservasCompletadas.length}</span>
            <span className="stat-label">Completadas</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🚫</div>
          <div className="stat-content">
            <span className="stat-number">{reservasCanceladas.length}</span>
            <span className="stat-label">Canceladas</span>
          </div>
        </div>
      </div>

      <div className="reservas-sections">
        {/* Reservas Activas */}
        <section className="reservas-section">
          <h3 className="section-title">
            🟢 Reservas Activas ({reservasActivas.length})
          </h3>
          {reservasActivas.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📅</span>
              <p>No tienes reservas activas</p>
              <small>Haz clic en un cargador del mapa para crear una nueva reserva</small>
            </div>
          ) : (
            <div className="reservas-grid">
              {reservasActivas.map(reserva => renderReserva(reserva, true))}
            </div>
          )}
        </section>

        {/* Reservas Completadas */}
        <section className="reservas-section">
          <h3 className="section-title">
            ✅ Reservas Completadas ({reservasCompletadas.length})
          </h3>
          {reservasCompletadas.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">✅</span>
              <p>No tienes reservas completadas</p>
            </div>
          ) : (
            <div className="reservas-grid">
              {reservasCompletadas.map(reserva => renderReserva(reserva))}
            </div>
          )}
        </section>

        {/* Reservas Canceladas */}
        {reservasCanceladas.length > 0 && (
          <section className="reservas-section">
            <h3 className="section-title">
              🚫 Reservas Canceladas ({reservasCanceladas.length})
            </h3>
            <div className="reservas-grid">
              {reservasCanceladas.map(reserva => renderReserva(reserva))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Reservar;