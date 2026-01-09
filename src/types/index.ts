export type UserRole = 'Administrador' | 'Usuario' | 'Técnico';

export interface ChargingPoint {
  id: string;
  ubicacion: string;
  estado: 'libre' | 'ocupado' | 'mantenimiento';
  coordenadas: { lat: number; lng: number };
  potencia: string;
}