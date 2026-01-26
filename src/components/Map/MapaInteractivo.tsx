import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import './Mapa.css';

// Interfaz para definir la estructura de un cargador
interface Cargador {
  id: string;
  nombre: string;
  posicion: [number, number];
  potencia: string;
  tipo: string;
  disponible: boolean;
}

interface MapaProps {
  onReservar?: (cargador: Cargador) => void;
}

const MapaInteractivo: React.FC<MapaProps> = ({ onReservar }) => {
  const [puntos, setPuntos] = useState<Cargador[]>([]);
  const [loading, setLoading] = useState(true);
  const [mostrarReserva, setMostrarReserva] = useState(false);
  const [cargadorSeleccionado, setCargadorSeleccionado] = useState<Cargador | null>(null);
  const [reservaData, setReservaData] = useState({
    propietario: '',
    vehiculoPlaca: '',
    fecha: '',
    hora: '',
    duracion: 1
  });
  
  const centroValencia: [number, number] = [39.4697, -0.3774];

  useEffect(() => {
    setLoading(true);
    
    // Datos realistas de cargadores en Valencia
    const datosValencia: Cargador[] = [
      {
        id: 'CG-001',
        nombre: 'Plaza del Ayuntamiento',
        posicion: [39.4697, -0.3774],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: 'CG-002', 
        nombre: 'Ciudad de las Artes y las Ciencias',
        posicion: [39.4564, -0.3523],
        potencia: '50 kW',
        tipo: 'CCS',
        disponible: true
      },
      {
        id: 'CG-003',
        nombre: 'Estación Central Xàtiva',
        posicion: [39.4668, -0.3774],
        potencia: '43 kW',
        tipo: 'CHAdeMO',
        disponible: false
      },
      {
        id: 'CG-004',
        nombre: 'Puerto de Valencia',
        posicion: [39.4560, -0.3320],
        potencia: '50 kW',
        tipo: 'CCS',
        disponible: true
      },
      {
        id: 'CG-005',
        nombre: 'Universidad Politécnica',
        posicion: [39.4817, -0.3421],
        potencia: '11 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: 'CG-006',
        nombre: 'Mercado Central',
        posicion: [39.4740, -0.3791],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: 'CG-007',
        nombre: 'Playa de Las Arenas',
        posicion: [39.4623, -0.3249],
        potencia: '11 kW',
        tipo: 'Type 2',
        disponible: false
      },
      {
        id: 'CG-008',
        nombre: 'Centro Comercial Aqua',
        posicion: [39.4342, -0.3583],
        potencia: '50 kW',
        tipo: 'CCS',
        disponible: true
      },
      {
        id: 'CG-009',
        nombre: 'Hospital La Fe',
        posicion: [39.4830, -0.3460],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: 'CG-010',
        nombre: 'Plaza de la Reina',
        posicion: [39.4754, -0.3793],
        potencia: '11 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: 'CG-011',
        nombre: 'Bioparc Valencia',
        posicion: [39.4775, -0.4106],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: false
      },
      {
        id: 'CG-012',
        nombre: 'Jardines del Turia',
        posicion: [39.4788, -0.3691],
        potencia: '11 kW',
        tipo: 'Type 2',
        disponible: true
      }
    ];

    setPuntos(datosValencia);
    setLoading(false);
  }, []);

  const abrirReserva = (cargador: Cargador) => {
    if (!cargador.disponible) {
      alert('Este cargador no está disponible actualmente');
      return;
    }
    // Navegar a la vista de cuestionario
    if (onReservar) {
      onReservar(cargador);
    }
  };

  const cerrarReserva = () => {
    setMostrarReserva(false);
    setCargadorSeleccionado(null);
    setReservaData({
      propietario: '',
      vehiculoPlaca: '',
      fecha: '',
      hora: '',
      duracion: 1
    });
  };

  const confirmarReserva = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica para confirmar la reserva
    console.log('Reserva confirmada:', reservaData);
    cerrarReserva();
  };

  if (loading) {
    return (
      <div className="map-wrapper">
        <div className="map-loading">
          Cargando puntos de carga...
        </div>
      </div>
    );
  }

  return (
    <div className="map-wrapper">
      <MapContainer 
        center={centroValencia} 
        zoom={12} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {puntos.map((cargador) => (
          <Marker key={cargador.id} position={cargador.posicion}>
            <Popup>
              <div style={{ padding: '0.75rem 0', minWidth: '280px' }}>
                <div style={{ 
                  borderBottom: '3px solid var(--primary-color)', 
                  paddingBottom: '0.5rem',
                  marginBottom: '0.75rem'
                }}>
                  <strong style={{ 
                    color: 'var(--primary-color)', 
                    fontSize: '1.3rem',
                    display: 'block',
                    lineHeight: '1.2'
                  }}>
                    {cargador.nombre}
                  </strong>
                </div>
                
                <div style={{ 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                  padding: '0.5rem',
                  background: cargador.disponible ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  borderRadius: '6px',
                  border: `1px solid ${cargador.disponible ? 'var(--primary-color)' : 'var(--danger-color)'}`
                }}>
                  <span style={{ 
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    color: 'var(--text-primary)'
                  }}>
                    {cargador.potencia}
                  </span>
                  <span style={{ 
                    fontSize: '0.9rem',
                    color: cargador.disponible ? 'var(--primary-color)' : 'var(--danger-color)',
                    fontWeight: 'bold'
                  }}>
                    {cargador.disponible ? 'Disponible' : 'Ocupado'}
                  </span>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ 
                    fontSize: '0.95rem', 
                    color: 'var(--text-secondary)',
                    marginBottom: '0.25rem'
                  }}>
                    <strong>Tipo:</strong> {cargador.tipo}
                  </div>
                  <div style={{ 
                    fontSize: '0.95rem', 
                    color: 'var(--text-secondary)'
                  }}>
                    <strong>ID:</strong> {cargador.id}
                  </div>
                </div>
                
                <button
                  onClick={() => abrirReserva(cargador)}
                  disabled={!cargador.disponible}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    backgroundColor: cargador.disponible ? 'var(--primary-color)' : 'var(--text-secondary)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: cargador.disponible ? 'pointer' : 'not-allowed',
                    transition: 'all 0.2s ease',
                    opacity: cargador.disponible ? 1 : 0.6
                  }}
                  onMouseOver={(e) => {
                    if (cargador.disponible) {
                      e.currentTarget.style.backgroundColor = 'var(--primary-dark)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (cargador.disponible) {
                      e.currentTarget.style.backgroundColor = 'var(--primary-color)';
                    }
                  }}
                >
                  {cargador.disponible ? 'Reservar Ahora' : 'No Disponible'}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Modal de Reserva */}
      {mostrarReserva && cargadorSeleccionado && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Reservar Cargador</h3>
              <button 
                className="close-button"
                onClick={cerrarReserva}
              >
                ×
              </button>
            </div>
            
            <div className="selected-charger-info">
              <h4>{cargadorSeleccionado.nombre}</h4>
              <div className="charger-specs">
                <span>⚡ {cargadorSeleccionado.potencia}</span>
                <span>🔌 {cargadorSeleccionado.tipo}</span>
                <span>🆔 {cargadorSeleccionado.id}</span>
              </div>
            </div>

            <form onSubmit={confirmarReserva} className="reservation-form">
              <div className="form-group">
                <label>👤 Propietario:</label>
                <input
                  type="text"
                  value={reservaData.propietario}
                  onChange={(e) => setReservaData({...reservaData, propietario: e.target.value})}
                  placeholder="Nombre completo"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>🚗 Placa del Vehículo:</label>
                <input
                  type="text"
                  value={reservaData.vehiculoPlaca}
                  onChange={(e) => setReservaData({...reservaData, vehiculoPlaca: e.target.value})}
                  placeholder="EV-2024-XXX"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>📅 Fecha:</label>
                <input
                  type="date"
                  value={reservaData.fecha}
                  onChange={(e) => setReservaData({...reservaData, fecha: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>🕐 Hora de Inicio:</label>
                <input
                  type="time"
                  value={reservaData.hora}
                  onChange={(e) => setReservaData({...reservaData, hora: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>⏱️ Duración:</label>
                <select
                  value={reservaData.duracion}
                  onChange={(e) => setReservaData({...reservaData, duracion: parseInt(e.target.value)})}
                >
                  <option value={1}>1 hora</option>
                  <option value={2}>2 horas</option>
                  <option value={3}>3 horas</option>
                  <option value={4}>4 horas</option>
                  <option value={6}>6 horas</option>
                  <option value={8}>8 horas</option>
                </select>
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={cerrarReserva}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Confirmar Reserva
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapaInteractivo;