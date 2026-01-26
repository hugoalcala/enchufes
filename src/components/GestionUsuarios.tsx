import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.tsx';

const GestionUsuarios: React.FC = () => {
  const { usuarios, crearUsuario, actualizarUsuario, eliminarUsuario, hasRole } = useAuth();
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    rol: 'usuario' as 'admin' | 'operador' | 'usuario',
    activo: true
  });

  if (!hasRole('admin')) {
    return (
      <div className="access-denied">
        <h2>🚫 Acceso Denegado</h2>
        <p>No tienes permisos para acceder a la gestión de usuarios.</p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (usuarioEditando) {
      actualizarUsuario(usuarioEditando, formData);
    } else {
      crearUsuario(formData);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      email: '',
      rol: 'usuario',
      activo: true
    });
    setMostrarFormulario(false);
    setUsuarioEditando(null);
  };

  const editarUsuario = (usuario: any) => {
    setFormData({
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
      activo: usuario.activo
    });
    setUsuarioEditando(usuario.id);
    setMostrarFormulario(true);
  };

  const usuariosActivos = usuarios.filter(u => u.activo);
  const usuariosInactivos = usuarios.filter(u => !u.activo);

  const getRolColor = (rol: string) => {
    switch (rol) {
      case 'admin': return '#ef4444';
      case 'operador': return '#f59e0b';
      case 'usuario': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getRolLabel = (rol: string) => {
    switch (rol) {
      case 'admin': return '👑 Administrador';
      case 'operador': return '⚙️ Operador';
      case 'usuario': return '👤 Usuario';
      default: return rol;
    }
  };

  return (
    <div className="gestion-usuarios-container">
      <div className="view-header">
        <h2>👥 Gestión de Usuarios</h2>
        <p>Administra usuarios y permisos del sistema</p>
      </div>

      <div className="usuarios-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <span className="stat-number">{usuarios.length}</span>
            <span className="stat-label">Total Usuarios</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <span className="stat-number">{usuariosActivos.length}</span>
            <span className="stat-label">Activos</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <span className="stat-number">{usuariosInactivos.length}</span>
            <span className="stat-label">Inactivos</span>
          </div>
        </div>

        <button 
          className="btn-nuevo-usuario"
          onClick={() => setMostrarFormulario(true)}
        >
          ➕ Nuevo Usuario
        </button>
      </div>

      {mostrarFormulario && (
        <div className="formulario-usuario-overlay">
          <div className="formulario-usuario-modal">
            <div className="formulario-header">
              <h3>{usuarioEditando ? '✏️ Editar Usuario' : '➕ Nuevo Usuario'}</h3>
              <button className="btn-close" onClick={resetForm}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>👤 Nombre Completo *</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>📧 Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>🏷️ Rol *</label>
                  <select
                    value={formData.rol}
                    onChange={(e) => setFormData({...formData, rol: e.target.value as any})}
                  >
                    <option value="usuario">👤 Usuario</option>
                    <option value="operador">⚙️ Operador</option>
                    <option value="admin">👑 Administrador</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>📊 Estado</label>
                  <select
                    value={formData.activo.toString()}
                    onChange={(e) => setFormData({...formData, activo: e.target.value === 'true'})}
                  >
                    <option value="true">✅ Activo</option>
                    <option value="false">❌ Inactivo</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancelar" onClick={resetForm}>
                  Cancelar
                </button>
                <button type="submit" className="btn-confirmar">
                  {usuarioEditando ? '💾 Guardar Cambios' : '➕ Crear Usuario'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="usuarios-tabla">
        <table className="tabla-usuarios">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Último Acceso</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(usuario => (
              <tr key={usuario.id} className={!usuario.activo ? 'usuario-inactivo' : ''}>
                <td>
                  <div className="usuario-info">
                    <div className="usuario-nombre">{usuario.nombre}</div>
                    <div className="usuario-email">{usuario.email}</div>
                  </div>
                </td>
                <td>
                  <span 
                    className="rol-badge"
                    style={{ backgroundColor: getRolColor(usuario.rol) + '20', color: getRolColor(usuario.rol) }}
                  >
                    {getRolLabel(usuario.rol)}
                  </span>
                </td>
                <td>
                  <span className={`estado-badge ${usuario.activo ? 'activo' : 'inactivo'}`}>
                    {usuario.activo ? '✅ Activo' : '❌ Inactivo'}
                  </span>
                </td>
                <td>
                  {usuario.ultimoAcceso ? 
                    new Date(usuario.ultimoAcceso).toLocaleDateString('es-ES', {
                      day: '2-digit',
                      month: '2-digit', 
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    }) 
                    : 'Nunca'
                  }
                </td>
                <td>
                  <div className="acciones-usuario">
                    <button 
                      className="btn-editar"
                      onClick={() => editarUsuario(usuario)}
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-eliminar"
                      onClick={() => eliminarUsuario(usuario.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GestionUsuarios;