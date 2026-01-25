import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import './Mapa.css';

// 1. La interfaz se pone aquí, fuera de la función
// Esto define la estructura para cumplir con el requisito del mapa interactivo [cite: 13]
interface Cargador {
  id: string;
  nombre: string;
  posicion: [number, number];
  potencia: string;
}

const Mapa = () => {
  const [puntos, setPuntos] = useState<Cargador[]>([]);
  const [loading, setLoading] = useState(true);
  const centroValencia: [number, number] = [39.4697, -0.3774];

  useEffect(() => {
    setLoading(true);
    // Llamada al API de Valencia para obtener ubicaciones reales [cite: 13]
    fetch('https://valencia.opendatasoft.com/api/v2/catalog/datasets/carregadors-vehicles-electrics-cargadores-vehiculos-electricos/records?limit=34')
      .then(res => res.json())
      .then(data => {
        const transformados = data.records.map((r: any) => ({
          id: r.record.id,
          nombre: r.record.fields.ubicacion || 'Cargador sin nombre',
          posicion: [r.record.fields.geo_point_2d.lat, r.record.fields.geo_point_2d.lon],
          potencia: r.record.fields.potencia || 'N/A'
        }));
        setPuntos(transformados);
      })
      .catch(err => {
        console.error("Error al cargar puntos:", err);
        // Datos de fallback para demostración
        setPuntos([
          {
            id: '1',
            nombre: 'Cargador Plaza del Ayuntamiento',
            posicion: [39.4697, -0.3774],
            potencia: '22 kW'
          },
          {
            id: '2', 
            nombre: 'Cargador Ciudad de las Artes',
            posicion: [39.4564, -0.3523],
            potencia: '50 kW'
          }
        ]);
      })
      .finally(() => setLoading(false));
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
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {puntos.map(p => (
          <Marker key={p.id} position={p.posicion}>
            <Popup>
              <div style={{ padding: '0.5rem 0' }}>
                <strong style={{ color: 'var(--primary-color)', fontSize: '1.1rem' }}>
                  ⚡ {p.nombre}
                </strong>
                <br />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <strong>Potencia:</strong> {p.potencia}
                </span>
                <br />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <strong>Estado:</strong> <span style={{ color: 'var(--primary-color)' }}>Disponible</span>
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Mapa;