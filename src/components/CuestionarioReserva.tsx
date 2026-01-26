import React, { useState } from 'react';
import { useReservas } from '../context/ReservasContext.tsx';

interface ChargerData {
  id: string;
  name: string;
  power: string;
  location?: [number, number];
}

interface CuestionarioReservaProps {
  onClose: () => void;
  chargerData?: ChargerData;
}

const CuestionarioReserva: React.FC<CuestionarioReservaProps> = ({ onClose, chargerData }) => {
  const { agregarReserva } = useReservas();
  const [paso, setPaso] = useState(1);
  const [datosReserva, setDatosReserva] = useState({
    // Paso 1: Información Personal
    propietario: '',
    telefono: '',
    email: '',
    
    // Paso 2: Información del Vehículo
    vehiculoPlaca: '',
    marca: '',
    modelo: '',
    tipoVehiculo: 'electrico',
    
    // Paso 3: Detalles de la Reserva
    fecha: new Date().toISOString().split('T')[0],
    horaInicio: '',
    duracion: 2,
    tipoRecarga: 'completa',
    
    // Paso 4: Servicios Adicionales
    serviciosAdicionales: [] as string[],
    notificaciones: true,
    recordatorio: true,
    seguro: false,
    comentarios: ''
  });

  const handleInputChange = (field: string, value: any) => {
    setDatosReserva(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const siguientePaso = () => {
    if (paso < 5) setPaso(paso + 1);
  };

  const pasoAnterior = () => {
    if (paso > 1) setPaso(paso - 1);
  };

  const confirmarReserva = () => {
    // Calcular costo total
    const costoBase = datosReserva.duracion * (datosReserva.tipoRecarga === 'Rápida' ? 12.5 : 8.75);
    const costoServicios = datosReserva.serviciosAdicionales.length * 15;
    const costoTotal = costoBase + costoServicios;

    // Agregar la reserva al contexto
    agregarReserva({
      cargadorId: chargerData?.id || 'unknown',
      cargadorNombre: chargerData?.name || 'Cargador desconocido',
      propietario: datosReserva.propietario,
      telefono: datosReserva.telefono,
      email: datosReserva.email,
      vehiculoPlaca: datosReserva.vehiculoPlaca,
      marca: datosReserva.marca,
      modelo: datosReserva.modelo,
      fecha: datosReserva.fecha,
      horaInicio: datosReserva.horaInicio,
      duracion: datosReserva.duracion,
      tipoRecarga: datosReserva.tipoRecarga,
      serviciosAdicionales: datosReserva.serviciosAdicionales,
      costoTotal: costoTotal
    });
    
    onClose();
  };

  const renderPaso1 = () => (
    <div className="cuestionario-step">
      <h3>👤 Información Personal</h3>
      <p>Necesitamos tus datos para procesar la reserva</p>
      
      <div className="form-group">
        <label>Nombre Completo *</label>
        <input
          type="text"
          value={datosReserva.propietario}
          onChange={(e) => handleInputChange('propietario', e.target.value)}
          placeholder="Ej: Juan Pérez García"
          required
        />
      </div>
      
      <div className="form-group">
        <label>Teléfono *</label>
        <input
          type="tel"
          value={datosReserva.telefono}
          onChange={(e) => handleInputChange('telefono', e.target.value)}
          placeholder="Ej: +34 600 123 456"
          required
        />
      </div>
      
      <div className="form-group">
        <label>Email *</label>
        <input
          type="email"
          value={datosReserva.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          placeholder="Ej: juan.perez@email.com"
          required
        />
      </div>
    </div>
  );

  const renderPaso2 = () => (
    <div className="cuestionario-step">
      <h3>🚗 Información del Vehículo</h3>
      <p>Detalles de tu vehículo eléctrico</p>
      
      <div className="form-group">
        <label>Placa del Vehículo *</label>
        <input
          type="text"
          value={datosReserva.vehiculoPlaca}
          onChange={(e) => handleInputChange('vehiculoPlaca', e.target.value)}
          placeholder="Ej: EV-2024-001"
          required
        />
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Marca *</label>
          <select
            value={datosReserva.marca}
            onChange={(e) => handleInputChange('marca', e.target.value)}
            required
          >
            <option value="">Seleccionar...</option>
            <option value="Tesla">Tesla</option>
            <option value="Nissan">Nissan</option>
            <option value="BMW">BMW</option>
            <option value="Hyundai">Hyundai</option>
            <option value="Volkswagen">Volkswagen</option>
            <option value="Audi">Audi</option>
            <option value="Mercedes">Mercedes</option>
            <option value="Peugeot">Peugeot</option>
            <option value="Otro">Otro</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Modelo *</label>
          <input
            type="text"
            value={datosReserva.modelo}
            onChange={(e) => handleInputChange('modelo', e.target.value)}
            placeholder="Ej: Model 3, Leaf, i3"
            required
          />
        </div>
      </div>
      
      <div className="form-group">
        <label>Tipo de Vehículo</label>
        <select
          value={datosReserva.tipoVehiculo}
          onChange={(e) => handleInputChange('tipoVehiculo', e.target.value)}
        >
          <option value="electrico">100% Eléctrico</option>
          <option value="hibrido">Híbrido Enchufable</option>
        </select>
      </div>
    </div>
  );

  const renderPaso3 = () => (
    <div className="cuestionario-step">
      <h3>📅 Detalles de la Reserva</h3>
      <p>Cuándo y por cuánto tiempo necesitas el cargador</p>
      
      <div className="selected-charger-summary">
        <h4>🔌 Cargador Seleccionado</h4>
        <div className="charger-details">
          <span>📍 {chargerData?.name}</span>
          <span>⚡ {chargerData?.power}</span>
          <span>🆔 ID: {chargerData?.id}</span>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Fecha *</label>
          <input
            type="date"
            value={datosReserva.fecha}
            onChange={(e) => handleInputChange('fecha', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Hora de Inicio *</label>
          <input
            type="time"
            value={datosReserva.horaInicio}
            onChange={(e) => handleInputChange('horaInicio', e.target.value)}
            required
          />
        </div>
      </div>
      
      <div className="form-group">
        <label>Duración Estimada</label>
        <select
          value={datosReserva.duracion}
          onChange={(e) => handleInputChange('duracion', parseInt(e.target.value))}
        >
          <option value={1}>1 hora - Carga rápida</option>
          <option value={2}>2 horas - Carga estándar</option>
          <option value={3}>3 horas - Carga completa</option>
          <option value={4}>4 horas - Carga extendida</option>
          <option value={6}>6 horas - Carga nocturna</option>
          <option value={8}>8 horas - Carga completa nocturna</option>
        </select>
      </div>
      
      <div className="form-group">
        <label>Tipo de Recarga</label>
        <div className="radio-group">
          <label className="radio-option">
            <input
              type="radio"
              value="rapida"
              checked={datosReserva.tipoRecarga === 'rapida'}
              onChange={(e) => handleInputChange('tipoRecarga', e.target.value)}
            />
            🚀 Carga Rápida (hasta 80%)
          </label>
          <label className="radio-option">
            <input
              type="radio"
              value="completa"
              checked={datosReserva.tipoRecarga === 'completa'}
              onChange={(e) => handleInputChange('tipoRecarga', e.target.value)}
            />
            🔋 Carga Completa (100%)
          </label>
          <label className="radio-option">
            <input
              type="radio"
              value="personalizada"
              checked={datosReserva.tipoRecarga === 'personalizada'}
              onChange={(e) => handleInputChange('tipoRecarga', e.target.value)}
            />
            ⚙️ Personalizada
          </label>
        </div>
      </div>
    </div>
  );

  const renderPaso4 = () => (
    <div className="cuestionario-step">
      <h3>🔔 Servicios Adicionales</h3>
      <p>Personaliza tu experiencia de carga</p>
      
      <div className="checkbox-group">
        <label className="checkbox-option">
          <input
            type="checkbox"
            checked={datosReserva.notificaciones}
            onChange={(e) => handleInputChange('notificaciones', e.target.checked)}
          />
          📱 Notificaciones SMS cuando la carga esté completa
        </label>
        
        <label className="checkbox-option">
          <input
            type="checkbox"
            checked={datosReserva.recordatorio}
            onChange={(e) => handleInputChange('recordatorio', e.target.checked)}
          />
          ⏰ Recordatorio 30 minutos antes de la cita
        </label>
        
        <label className="checkbox-option">
          <input
            type="checkbox"
            checked={datosReserva.seguro}
            onChange={(e) => handleInputChange('seguro', e.target.checked)}
          />
          🛡️ Seguro de protección durante la carga (+2€)
        </label>
      </div>
      
      <div className="form-group">
        <label>Comentarios o Instrucciones Especiales</label>
        <textarea
          value={datosReserva.comentarios}
          onChange={(e) => handleInputChange('comentarios', e.target.value)}
          placeholder="Ej: Necesito ayuda para conectar el cable, vehículo de empresa..."
          rows={4}
        />
      </div>
    </div>
  );

  const renderPaso5 = () => (
    <div className="cuestionario-step">
      <h3>✅ Confirmación de Reserva</h3>
      <p>Revisa todos los datos antes de confirmar</p>
      
      <div className="resumen-reserva">
        <div className="resumen-section">
          <h4>👤 Datos Personales</h4>
          <p><strong>Nombre:</strong> {datosReserva.propietario}</p>
          <p><strong>Teléfono:</strong> {datosReserva.telefono}</p>
          <p><strong>Email:</strong> {datosReserva.email}</p>
        </div>
        
        <div className="resumen-section">
          <h4>🚗 Vehículo</h4>
          <p><strong>Vehículo:</strong> {datosReserva.marca} {datosReserva.modelo}</p>
          <p><strong>Placa:</strong> {datosReserva.vehiculoPlaca}</p>
          <p><strong>Tipo:</strong> {datosReserva.tipoVehiculo === 'electrico' ? '100% Eléctrico' : 'Híbrido Enchufable'}</p>
        </div>
        
        <div className="resumen-section">
          <h4>🔌 Reserva</h4>
          <p><strong>Cargador:</strong> {chargerData?.name}</p>
          <p><strong>Fecha:</strong> {datosReserva.fecha}</p>
          <p><strong>Hora:</strong> {datosReserva.horaInicio}</p>
          <p><strong>Duración:</strong> {datosReserva.duracion} horas</p>
          <p><strong>Tipo:</strong> {datosReserva.tipoRecarga}</p>
        </div>
        
        <div className="resumen-section">
          <h4>💰 Costo Estimado</h4>
          <p><strong>Carga:</strong> {(datosReserva.duracion * 0.25).toFixed(2)}€</p>
          {datosReserva.seguro && <p><strong>Seguro:</strong> 2.00€</p>}
          <p className="total"><strong>Total:</strong> {(datosReserva.duracion * 0.25 + (datosReserva.seguro ? 2 : 0)).toFixed(2)}€</p>
        </div>
      </div>
      
      <div className="terms">
        <label className="checkbox-option">
          <input type="checkbox" required />
          Acepto los términos y condiciones de uso
        </label>
      </div>
    </div>
  );

  return (
    <div className="cuestionario-reserva">
      <div className="cuestionario-header">
        <button className="btn-back" onClick={onClose}>
          ← Volver al Mapa
        </button>
        <h2>📋 Reservar Cargador</h2>
        <div className="progress-bar">
          <div className="progress-step" data-active={paso >= 1}>1</div>
          <div className="progress-step" data-active={paso >= 2}>2</div>
          <div className="progress-step" data-active={paso >= 3}>3</div>
          <div className="progress-step" data-active={paso >= 4}>4</div>
          <div className="progress-step" data-active={paso >= 5}>5</div>
        </div>
      </div>
      
      <div className="cuestionario-content">
        {paso === 1 && renderPaso1()}
        {paso === 2 && renderPaso2()}
        {paso === 3 && renderPaso3()}
        {paso === 4 && renderPaso4()}
        {paso === 5 && renderPaso5()}
      </div>
      
      <div className="cuestionario-actions">
        {paso > 1 && (
          <button className="btn-secondary" onClick={pasoAnterior}>
            ← Anterior
          </button>
        )}
        
        {paso < 5 ? (
          <button className="btn-primary" onClick={siguientePaso}>
            Siguiente →
          </button>
        ) : (
          <button className="btn-primary" onClick={confirmarReserva}>
            🎉 Confirmar Reserva
          </button>
        )}
      </div>
    </div>
  );
};

export default CuestionarioReserva;