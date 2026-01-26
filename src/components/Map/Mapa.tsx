import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import CuestionarioReserva from '../CuestionarioReserva.tsx';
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

interface Reserva {
  vehiculoPlaca: string;
  propietario: string;
  fecha: string;
  hora: string;
  duracion: number;
}

const Mapa = () => {
  const [puntos, setPuntos] = useState<Cargador[]>([]);
  const [loading, setLoading] = useState(true);
  const [mostrarReservaModal, setMostrarReservaModal] = useState(false);
  const [cargadorSeleccionado, setCargadorSeleccionado] = useState<Cargador | null>(null);
  const [reservaData, setReservaData] = useState<Reserva>({
    vehiculoPlaca: '',
    propietario: '',
    fecha: '',
    hora: '',
    duracion: 1
  });
  
  const centroValencia: [number, number] = [39.4697, -0.3774];

  const handleReservar = (cargador: Cargador) => {
    setCargadorSeleccionado(cargador);
    setMostrarReservaModal(true);
  };

  const handleCloseModal = () => {
    setMostrarReservaModal(false);
    setCargadorSeleccionado(null);
  };

  useEffect(() => {
    setLoading(true);
    
    // Datos realistas de cargadores en Valencia
    const datosValencia: Cargador[] = [
      {
        id: '1',
        nombre: 'Plaza del Ayuntamiento',
        posicion: [39.4697, -0.3774],
        potencia: '22 kW'
      },
      {
        id: '2', 
        nombre: 'Ciudad de las Artes y las Ciencias',
        posicion: [39.4564, -0.3523],
        potencia: '50 kW'
      },
      {
        id: '3',
        nombre: 'Estación Central Xàtiva',
        posicion: [39.4668, -0.3774],
        potencia: '43 kW'
      },
      {
        id: '4',
        nombre: 'Puerto de Valencia',
        posicion: [39.4560, -0.3320],
        potencia: '50 kW'
      },
      {
        id: '5',
        nombre: 'Universidad Politécnica',
        posicion: [39.4817, -0.3472],
        potencia: '22 kW'
      },
      {
        id: '6',
        nombre: 'Mercado Central',
        posicion: [39.4740, -0.3789],
        potencia: '22 kW'
      },
      {
        id: '7',
        nombre: 'Bioparc Valencia',
        posicion: [39.4785, -0.4103],
        potencia: '43 kW'
      },
      {
        id: '8',
        nombre: 'Palau de la Música',
        posicion: [39.4805, -0.3755],
        potencia: '22 kW'
      },
      {
        id: '9',
        nombre: 'Playa de la Malvarrosa',
        posicion: [39.4838, -0.3244],
        potencia: '50 kW'
      },
      {
        id: '10',
        nombre: 'Hospital La Fe',
        posicion: [39.4521, -0.3461],
        potencia: '22 kW'
      },
      {
        id: '11',
        nombre: 'Aeropuerto de Valencia',
        posicion: [39.4893, -0.4817],
        potencia: '50 kW'
      },
      {
        id: '12',
        nombre: 'Jardines del Turia',
        posicion: [39.4755, -0.3640],
        potencia: '22 kW'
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
                      fontSize: '0.9rem'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#059669'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'var(--primary-color)'}
                  >
                    📅 Reservar ahora
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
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