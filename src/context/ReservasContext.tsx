import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Reserva {
  id: string;
  cargadorId: string;
  cargadorNombre: string;
  propietario: string;
  telefono: string;
  email: string;
  vehiculoPlaca: string;
  marca: string;
  modelo: string;
  fecha: string;
  horaInicio: string;
  duracion: number;
  tipoRecarga: string;
  serviciosAdicionales: string[];
  costoTotal: number;
  estado: 'activa' | 'completada' | 'cancelada';
  fechaCreacion: string;
}

interface ReservasContextType {
  reservas: Reserva[];
  agregarReserva: (reserva: Omit<Reserva, 'id' | 'fechaCreacion' | 'estado'>) => void;
  cancelarReserva: (id: string) => void;
  obtenerReservasActivas: () => Reserva[];
  obtenerReservasPorCargador: (cargadorId: string) => Reserva[];
}

const ReservasContext = createContext<ReservasContextType | undefined>(undefined);

export const useReservas = () => {
  const context = useContext(ReservasContext);
  if (!context) {
    throw new Error('useReservas must be used within a ReservasProvider');
  }
  return context;
};

interface ReservasProviderProps {
  children: ReactNode;
}

export const ReservasProvider: React.FC<ReservasProviderProps> = ({ children }) => {
  const [reservas, setReservas] = useState<Reserva[]>([
    // Reservas de ejemplo
    {
      id: '1',
      cargadorId: '1',
      cargadorNombre: 'Plaza del Ayuntamiento',
      propietario: 'María García',
      telefono: '+34 666 777 888',
      email: 'maria.garcia@email.com',
      vehiculoPlaca: 'ABC-1234',
      marca: 'Tesla',
      modelo: 'Model 3',
      fecha: '2026-01-27',
      horaInicio: '14:00',
      duracion: 2,
      tipoRecarga: 'Rápida',
      serviciosAdicionales: ['Limpieza del vehículo'],
      costoTotal: 45.50,
      estado: 'activa',
      fechaCreacion: '2026-01-26T10:30:00Z'
    },
    {
      id: '2',
      cargadorId: '3',
      cargadorNombre: 'Estación Central Xàtiva',
      propietario: 'Juan López',
      telefono: '+34 655 888 999',
      email: 'juan.lopez@email.com',
      vehiculoPlaca: 'XYZ-5678',
      marca: 'Nissan',
      modelo: 'Leaf',
      fecha: '2026-01-26',
      horaInicio: '16:30',
      duracion: 1,
      tipoRecarga: 'Normal',
      serviciosAdicionales: [],
      costoTotal: 15.75,
      estado: 'completada',
      fechaCreacion: '2026-01-25T08:15:00Z'
    }
  ]);

  const agregarReserva = (nuevaReserva: Omit<Reserva, 'id' | 'fechaCreacion' | 'estado'>) => {
    const reserva: Reserva = {
      ...nuevaReserva,
      id: `reserva_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      estado: 'activa',
      fechaCreacion: new Date().toISOString()
    };
    
    setReservas(prev => [reserva, ...prev]);
    
    // Notificación de éxito
    setTimeout(() => {
      alert(`🎉 ¡Reserva confirmada!
      
📱 Te hemos enviado un SMS al ${nuevaReserva.telefono}
📧 Y un email a ${nuevaReserva.email}
🆔 ID de reserva: ${reserva.id}

🚗 ${nuevaReserva.marca} ${nuevaReserva.modelo} (${nuevaReserva.vehiculoPlaca})
📅 ${nuevaReserva.fecha} a las ${nuevaReserva.horaInicio}
⏱️ Duración: ${nuevaReserva.duracion} ${nuevaReserva.duracion === 1 ? 'hora' : 'horas'}
💰 Total: ${nuevaReserva.costoTotal}€`);
    }, 500);
  };

  const cancelarReserva = (id: string) => {
    setReservas(prev => 
      prev.map(reserva => 
        reserva.id === id 
          ? { ...reserva, estado: 'cancelada' as const }
          : reserva
      )
    );
  };

  const obtenerReservasActivas = () => {
    return reservas.filter(reserva => reserva.estado === 'activa');
  };

  const obtenerReservasPorCargador = (cargadorId: string) => {
    const ahora = new Date();
    const hoy = ahora.toISOString().split('T')[0];
    const horaActual = ahora.getHours();
    
    return reservas.filter(reserva => 
      reserva.cargadorId === cargadorId && 
      reserva.estado === 'activa' &&
      (reserva.fecha > hoy || 
       (reserva.fecha === hoy && parseInt(reserva.horaInicio.split(':')[0]) > horaActual))
    );
  };

  return (
    <ReservasContext.Provider value={{
      reservas,
      agregarReserva,
      cancelarReserva,
      obtenerReservasActivas,
      obtenerReservasPorCargador
    }}>
      {children}
    </ReservasContext.Provider>
  );
};