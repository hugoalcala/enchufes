import React, { useState } from 'react';

interface Notificacion {
  id: string;
  tipo: 'info' | 'warning' | 'success' | 'error';
  titulo: string;
  mensaje: string;
  tiempo: string;
  leida: boolean;
}

const Notificaciones: React.FC = () => {
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>([
    {
      id: '1',
      tipo: 'success',
      titulo: 'Nueva sesión iniciada',
      mensaje: 'Cargador en Plaza del Ayuntamiento activo',
      tiempo: 'hace 2 min',
      leida: false
    },
    {
      id: '2', 
      tipo: 'warning',
      titulo: 'Mantenimiento programado',
      mensaje: 'Cargador en C/ Colón fuera de servicio mañana',
      tiempo: 'hace 15 min',
      leida: false
    },
    {
      id: '3',
      tipo: 'info',
      titulo: 'Actualización completada',
      mensaje: 'Sistema actualizado a la versión 2.1.0',
      tiempo: 'hace 1h',
      leida: true
    },
    {
      id: '4',
      tipo: 'error',
      titulo: 'Error de conexión',
      mensaje: 'Cargador en Ciudad de las Artes sin conexión',
      tiempo: 'hace 2h',
      leida: true
    }
  ]);

  const marcarComoLeida = (id: string) => {
    setNotificaciones(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, leida: true } : notif
      )
    );
  };

  const getIcono = (tipo: string) => {
    switch (tipo) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  };

  const getColor = (tipo: string) => {
    switch (tipo) {
      case 'success': return 'var(--primary-color)';
      case 'warning': return 'var(--accent-color)';
      case 'error': return 'var(--danger-color)';
      default: return 'var(--secondary-color)';
    }
  };

  const noLeidas = notificaciones.filter(n => !n.leida).length;

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h3>Notificaciones</h3>
        {noLeidas > 0 && (
          <span className="notification-badge">{noLeidas}</span>
        )}
      </div>
      
      <div className="notifications-list">
        {notificaciones.map(notif => (
          <div 
            key={notif.id}
            className={`notification-item ${!notif.leida ? 'unread' : ''}`}
            onClick={() => marcarComoLeida(notif.id)}
            style={{
              borderLeft: `4px solid ${getColor(notif.tipo)}`,
              backgroundColor: !notif.leida ? 'rgba(16, 185, 129, 0.05)' : 'transparent'
            }}
          >
            <div className="notification-content">
              <div className="notification-top">
                <span className="notification-icon">{getIcono(notif.tipo)}</span>
                <span className="notification-title">{notif.titulo}</span>
                <span className="notification-time">{notif.tiempo}</span>
              </div>
              <p className="notification-message">{notif.mensaje}</p>
            </div>
            {!notif.leida && <div className="unread-dot"></div>}
          </div>
        ))}
      </div>
      
      <div className="notifications-footer">
        <button className="btn-secondary" style={{ width: '100%', fontSize: '0.8rem' }}>
          Ver todas las notificaciones
        </button>
      </div>
    </div>
  );
};

export default Notificaciones;