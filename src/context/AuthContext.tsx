import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'admin' | 'operador' | 'usuario';
  activo: boolean;
  fechaCreacion: string;
  ultimoAcceso?: string;
}

interface AuthContextType {
  usuario: Usuario | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (rol: string) => boolean;
  usuarios: Usuario[];
  crearUsuario: (usuario: Omit<Usuario, 'id' | 'fechaCreacion'>) => void;
  actualizarUsuario: (id: string, datos: Partial<Usuario>) => void;
  eliminarUsuario: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>({
    id: 'admin001',
    nombre: 'Administrador Sistema',
    email: 'admin@voltfleet.com',
    rol: 'admin',
    activo: true,
    fechaCreacion: '2026-01-01T00:00:00Z',
    ultimoAcceso: new Date().toISOString()
  });

  const [usuarios, setUsuarios] = useState<Usuario[]>([
    {
      id: 'admin001',
      nombre: 'Administrador Sistema',
      email: 'admin@voltfleet.com',
      rol: 'admin',
      activo: true,
      fechaCreacion: '2026-01-01T00:00:00Z',
      ultimoAcceso: new Date().toISOString()
    },
    {
      id: 'op001',
      nombre: 'Carlos Operador',
      email: 'carlos@voltfleet.com',
      rol: 'operador',
      activo: true,
      fechaCreacion: '2026-01-10T00:00:00Z',
      ultimoAcceso: '2026-01-25T14:30:00Z'
    },
    {
      id: 'user001',
      nombre: 'Ana García',
      email: 'ana@example.com',
      rol: 'usuario',
      activo: true,
      fechaCreacion: '2026-01-15T00:00:00Z',
      ultimoAcceso: '2026-01-26T09:15:00Z'
    }
  ]);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Simulación de autenticación
    const usuarioEncontrado = usuarios.find(u => u.email === email && u.activo);
    
    if (usuarioEncontrado) {
      const usuarioConAcceso = {
        ...usuarioEncontrado,
        ultimoAcceso: new Date().toISOString()
      };
      
      setUsuario(usuarioConAcceso);
      setUsuarios(prev => prev.map(u => u.id === usuarioEncontrado.id ? usuarioConAcceso : u));
      
      // Simular delay de autenticación
      await new Promise(resolve => setTimeout(resolve, 1000));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUsuario(null);
  };

  const isAuthenticated = !!usuario;

  const hasRole = (rol: string): boolean => {
    if (!usuario) return false;
    
    // Admin tiene todos los permisos
    if (usuario.rol === 'admin') return true;
    
    // Operador puede hacer casi todo excepto gestión de usuarios
    if (usuario.rol === 'operador' && rol !== 'admin') return true;
    
    // Usuario solo permisos básicos
    if (usuario.rol === 'usuario' && rol === 'usuario') return true;
    
    return usuario.rol === rol;
  };

  const crearUsuario = (nuevoUsuario: Omit<Usuario, 'id' | 'fechaCreacion'>) => {
    if (!hasRole('admin')) {
      alert('No tienes permisos para crear usuarios');
      return;
    }

    const usuario: Usuario = {
      ...nuevoUsuario,
      id: `user_${Date.now()}`,
      fechaCreacion: new Date().toISOString()
    };

    setUsuarios(prev => [...prev, usuario]);
    alert(`Usuario ${usuario.nombre} creado exitosamente`);
  };

  const actualizarUsuario = (id: string, datos: Partial<Usuario>) => {
    if (!hasRole('admin') && usuario?.id !== id) {
      alert('No tienes permisos para editar este usuario');
      return;
    }

    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, ...datos } : u));
    
    if (usuario?.id === id) {
      setUsuario(prev => prev ? { ...prev, ...datos } : prev);
    }
  };

  const eliminarUsuario = (id: string) => {
    if (!hasRole('admin')) {
      alert('No tienes permisos para eliminar usuarios');
      return;
    }

    if (id === usuario?.id) {
      alert('No puedes eliminar tu propia cuenta');
      return;
    }

    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, activo: false } : u));
    alert('Usuario desactivado exitosamente');
  };

  return (
    <AuthContext.Provider value={{
      usuario,
      login,
      logout,
      isAuthenticated,
      hasRole,
      usuarios,
      crearUsuario,
      actualizarUsuario,
      eliminarUsuario
    }}>
      {children}
    </AuthContext.Provider>
  );
};