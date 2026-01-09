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
  const centroValencia: [number, number] = [39.4697, -0.3774];

  useEffect(() => {
    // Llamada al API de Valencia para obtener ubicaciones reales [cite: 13]
    fetch('https://valencia.opendatasoft.com/api/v2/catalog/datasets/carregadors-vehicles-electrics-cargadores-vehiculos-electricos/records?limit=34')
      .then(res => res.json())
      .then(data => {
        const transformados = data.records.map((r: any) => ({
          id: r.record.id,
          nombre: r.record.fields.ubicacion,
          posicion: [r.record.fields.geo_point_2d.lat, r.record.fields.geo_point_2d.lon],
          potencia: r.record.fields.potencia
        }));
        setPuntos(transformados);
      })
      .catch(err => console.error("Error al cargar puntos:", err));
  }, []);

  return (
    <div className="map-wrapper">
      <MapContainer center={centroValencia} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {puntos.map(p => (
          <Marker key={p.id} position={p.posicion}>
            <Popup>
              <strong>{p.nombre}</strong> <br /> 
              Potencia: {p.potencia}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Mapa;