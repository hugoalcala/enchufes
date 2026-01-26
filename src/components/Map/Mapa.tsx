import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import CuestionarioReserva from '../CuestionarioReserva.tsx';
import { useReservas } from '../../context/ReservasContext.tsx';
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

const Mapa = () => {
  const { agregarReserva } = useReservas();
  const [puntos, setPuntos] = useState<Cargador[]>([]);
  const [loading, setLoading] = useState(true);
  const [mostrarFormularioReserva, setMostrarFormularioReserva] = useState(false);
  const [cargadorSeleccionado, setCargadorSeleccionado] = useState<Cargador | null>(null);
  const [datosReservaRapida, setDatosReservaRapida] = useState({
    modelo: '',
    fecha: new Date().toISOString().split('T')[0],
    duracion: 1,
    tipoRecarga: 'Normal'
  });
  const [mostrarReservaModal, setMostrarReservaModal] = useState(false);
  
  const centroValencia: [number, number] = [39.4697, -0.3774];

  const handleReservar = (cargador: Cargador) => {
    setCargadorSeleccionado(cargador);
    setMostrarFormularioReserva(true);
  };

  const calcularPrecio = () => {
    const precioBase = datosReservaRapida.tipoRecarga === 'Rápida' ? 12.5 : 8.75;
    return (precioBase * datosReservaRapida.duracion).toFixed(2);
  };

  const confirmarReservaRapida = () => {
    if (!datosReservaRapida.modelo.trim()) {
      alert('Por favor, ingresa el modelo del vehículo');
      return;
    }

    const nombresPropietarios = ['Ana García', 'Carlos López', 'María Rodríguez', 'Juan Martínez', 'Laura Sánchez'];
    const horasDisponibles = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
    
    agregarReserva({
      cargadorId: cargadorSeleccionado!.id,
      cargadorNombre: cargadorSeleccionado!.nombre,
      propietario: nombresPropietarios[Math.floor(Math.random() * nombresPropietarios.length)],
      telefono: `+34 ${Math.floor(Math.random() * 900 + 600)} ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 900 + 100)}`,
      email: 'usuario@example.com',
      vehiculoPlaca: `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(Math.random() * 9000 + 1000)}`,
      marca: datosReservaRapida.modelo.split(' ')[0] || 'Tesla',
      modelo: datosReservaRapida.modelo.split(' ').slice(1).join(' ') || 'Model 3',
      fecha: datosReservaRapida.fecha,
      horaInicio: horasDisponibles[Math.floor(Math.random() * horasDisponibles.length)],
      duracion: datosReservaRapida.duracion,
      tipoRecarga: datosReservaRapida.tipoRecarga,
      serviciosAdicionales: [],
      costoTotal: parseFloat(calcularPrecio())
    });

    setMostrarFormularioReserva(false);
    setDatosReservaRapida({ modelo: '', fecha: new Date().toISOString().split('T')[0], duracion: 1, tipoRecarga: 'Normal' });
  };

  const handleCloseModal = () => {
    setMostrarReservaModal(false);
    setCargadorSeleccionado(null);
  };

  const cerrarFormularioReserva = () => {
    setMostrarFormularioReserva(false);
    setCargadorSeleccionado(null);
    setDatosReservaRapida({ modelo: '', fecha: new Date().toISOString().split('T')[0], duracion: 1, tipoRecarga: 'Normal' });
  };

  useEffect(() => {
    setLoading(true);
    
    // Datos realistas de cargadores en Valencia
    const datosValencia: Cargador[] = [
      {
        id: '1',
        nombre: 'Plaza del Ayuntamiento',
        posicion: [39.4697, -0.3774],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: '2', 
        nombre: 'Ciudad de las Artes y las Ciencias',
        posicion: [39.4564, -0.3523],
        potencia: '50 kW',
        tipo: 'CCS',
        disponible: true
      },
      {
        id: '3',
        nombre: 'Estación Central Xàtiva',
        posicion: [39.4668, -0.3774],
        potencia: '43 kW',
        tipo: 'CHAdeMO',
        disponible: false
      },
      {
        id: '4',
        nombre: 'Puerto de Valencia',
        posicion: [39.4560, -0.3320],
        potencia: '50 kW',
        tipo: 'CCS',
        disponible: true
      },
      {
        id: '5',
        nombre: 'Universidad Politécnica',
        posicion: [39.4817, -0.3472],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: '6',
        nombre: 'Mercado Central',
        posicion: [39.4740, -0.3789],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: '7',
        nombre: 'Bioparc Valencia',
        posicion: [39.4785, -0.4103],
        potencia: '43 kW',
        tipo: 'CHAdeMO',
        disponible: true
      },
      {
        id: '8',
        nombre: 'Palau de la Música',
        posicion: [39.4805, -0.3755],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: '9',
        nombre: 'Playa de la Malvarrosa',
        posicion: [39.4838, -0.3244],
        potencia: '50 kW',
        tipo: 'CCS',
        disponible: true
      },
      {
        id: '10',
        nombre: 'Hospital La Fe',
        posicion: [39.4521, -0.3461],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      },
      {
        id: '11',
        nombre: 'Aeropuerto de Valencia',
        posicion: [39.4893, -0.4817],
        potencia: '50 kW',
        tipo: 'CCS',
        disponible: false
      },
      {
        id: '12',
        nombre: 'Jardines del Turia',
        posicion: [39.4755, -0.3640],
        potencia: '22 kW',
        tipo: 'Type 2',
        disponible: true
      }
    ];

    // Cargar datos directamente
    console.log('Cargando cargadores de Valencia...');
    setPuntos(datosValencia);
    setLoading(false);
  }, []);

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
        {puntos.map((p, index) => (
          <Marker key={p.id} position={p.posicion}>
            <Popup>
              <div style={{ padding: '0.75rem 0', minWidth: '220px' }}>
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
                    ⚡ {p.nombre}
                  </strong>
                </div>
                
                <div style={{ 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                  padding: '0.5rem',
                  backgroundColor: '#f0f9ff',
                  borderRadius: '8px'
                }}>
                  <div>
                    <span style={{ 
                      color: '#64748b', 
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      display: 'block'
                    }}>
                      POTENCIA
                    </span>
                    <span style={{ 
                      color: 'var(--primary-color)', 
                      fontSize: '1.1rem',
                      fontWeight: '700'
                    }}>
                      {p.potencia}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ 
                      color: '#64748b', 
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      display: 'block'
                    }}>
                      ESTADO
                    </span>
                    <span style={{ 
                      color: '#059669', 
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}>
                      ✅ Disponible
                    </span>
                  </div>
                </div>
                
                <div style={{ 
                  textAlign: 'center',
                  padding: '0.5rem',
                  backgroundColor: 'var(--primary-light)',
                  borderRadius: '8px',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  <span style={{ 
                    fontSize: '0.8rem',
                    color: 'var(--primary-dark)',
                    fontWeight: '600',
                    display: 'block',
                    marginBottom: '0.5rem'
                  }}>
                    📍 Estación #{index + 1} • ID: {p.id}
                  </span>
                  <button 
                    onClick={() => handleReservar(p)}
                    style={{
                      backgroundColor: 'var(--primary-color)',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      (e.target as HTMLButtonElement).style.backgroundColor = '#059669';
                    }}
                    onMouseOut={(e) => {
                      (e.target as HTMLButtonElement).style.backgroundColor = 'var(--primary-color)';
                    }}
                  >
                    📅 Reservar ahora
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {mostrarFormularioReserva && cargadorSeleccionado && (
        <div className="formulario-reserva-overlay">
          <div className="formulario-reserva-modal">
            <div className="formulario-header">
              <h3>⚡ Reservar Cargador</h3>
              <button className="btn-close" onClick={cerrarFormularioReserva}>✕</button>
            </div>
            
            <div className="cargador-info">
              <h4>📍 {cargadorSeleccionado.nombre}</h4>
              <p>⚡ {cargadorSeleccionado.potencia} • 🆔 ID: {cargadorSeleccionado.id}</p>
            </div>

            <div className="formulario-campos">
              <div className="campo-grupo">
                <label>🚗 Modelo del Vehículo *</label>
                <input
                  type="text"
                  placeholder="Ej: Tesla Model 3, Nissan Leaf..."
                  value={datosReservaRapida.modelo}
                  onChange={(e) => setDatosReservaRapida({...datosReservaRapida, modelo: e.target.value})}
                />
              </div>

              <div className="campo-grupo">
                <label>📅 Fecha *</label>
                <input
                  type="date"
                  value={datosReservaRapida.fecha}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDatosReservaRapida({...datosReservaRapida, fecha: e.target.value})}
                />
              </div>

              <div className="campo-grupo">
                <label>⏱️ Duración (horas) *</label>
                <select
                  value={datosReservaRapida.duracion}
                  onChange={(e) => setDatosReservaRapida({...datosReservaRapida, duracion: parseInt(e.target.value)})}
                >
                  <option value={1}>1 hora</option>
                  <option value={2}>2 horas</option>
                  <option value={3}>3 horas</option>
                  <option value={4}>4 horas</option>
                  <option value={6}>6 horas</option>
                  <option value={8}>8 horas</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label>⚡ Tipo de Recarga *</label>
                <select
                  value={datosReservaRapida.tipoRecarga}
                  onChange={(e) => setDatosReservaRapida({...datosReservaRapida, tipoRecarga: e.target.value})}
                >
                  <option value="Normal">Normal (€8.75/hora)</option>
                  <option value="Rápida">Rápida (€12.5/hora)</option>
                </select>
              </div>

              <div className="precio-calculado">
                <div className="precio-detalle">
                  <span>Costo total estimado:</span>
                  <span className="precio-valor">€{calcularPrecio()}</span>
                </div>
                <small>
                  {datosReservaRapida.duracion} hora{datosReservaRapida.duracion > 1 ? 's' : ''} × 
                  €{datosReservaRapida.tipoRecarga === 'Rápida' ? '12.5' : '8.75'}/hora
                </small>
              </div>
            </div>

            <div className="formulario-acciones">
              <button className="btn-cancelar" onClick={cerrarFormularioReserva}>
                Cancelar
              </button>
              <button className="btn-confirmar" onClick={confirmarReservaRapida}>
                💳 Confirmar Reserva (€{calcularPrecio()})
              </button>
            </div>
          </div>
        </div>
      )}

      {mostrarReservaModal && cargadorSeleccionado && (
        <CuestionarioReserva 
          onClose={handleCloseModal} 
          chargerData={{
            id: cargadorSeleccionado.id,
            name: cargadorSeleccionado.nombre,
            power: cargadorSeleccionado.potencia,
            location: cargadorSeleccionado.posicion
          }}
        />
      )}
    </div>
  );
};

export default Mapa;