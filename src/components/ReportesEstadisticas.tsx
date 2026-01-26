import React, { useState } from 'react';
import { useReservas } from '../context/ReservasContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';

const ReportesEstadisticas: React.FC = () => {
  const { reservas } = useReservas();
  const { hasRole } = useAuth();
  const [filtroFecha, setFiltroFecha] = useState('ultimos30');
  const [tipoReporte, setTipoReporte] = useState('consumo');

  // Calcular estadísticas
  const totalReservas = reservas.length;
  const reservasActivas = reservas.filter(r => r.estado === 'activa').length;
  const reservasCompletadas = reservas.filter(r => r.estado === 'completada').length;
  const ingresosTotales = reservas
    .filter(r => r.estado === 'completada')
    .reduce((sum, r) => sum + r.costoTotal, 0);

  // Estadísticas por cargador
  const estadisticasPorCargador = reservas.reduce((acc, reserva) => {
    const cargador = reserva.cargadorNombre;
    if (!acc[cargador]) {
      acc[cargador] = {
        nombre: cargador,
        reservas: 0,
        ingresos: 0,
        horasUso: 0,
        disponibilidad: 0
      };
    }
    acc[cargador].reservas++;
    if (reserva.estado === 'completada') {
      acc[cargador].ingresos += reserva.costoTotal;
    }
    acc[cargador].horasUso += reserva.duracion;
    return acc;
  }, {} as any);

  // Estadísticas por tipo de recarga
  const estadisticasPorTipo = reservas.reduce((acc, reserva) => {
    const tipo = reserva.tipoRecarga;
    if (!acc[tipo]) {
      acc[tipo] = { cantidad: 0, ingresos: 0 };
    }
    acc[tipo].cantidad++;
    if (reserva.estado === 'completada') {
      acc[tipo].ingresos += reserva.costoTotal;
    }
    return acc;
  }, {} as any);

  // Datos para gráficos (simulados)
  const consumoEnergetico = [
    { mes: 'Enero', kwh: 1250, ahorro: 340 },
    { mes: 'Diciembre', kwh: 980, ahorro: 265 },
    { mes: 'Noviembre', kwh: 1100, ahorro: 298 }
  ];

  const usosPorDia = [
    { dia: 'Lun', reservas: 12 },
    { dia: 'Mar', reservas: 15 },
    { dia: 'Mié', reservas: 18 },
    { dia: 'Jue', reservas: 22 },
    { dia: 'Vie', reservas: 25 },
    { dia: 'Sáb', reservas: 8 },
    { dia: 'Dom', reservas: 6 }
  ];

  if (!hasRole('operador') && !hasRole('admin')) {
    return (
      <div className="access-denied">
        <h2>🚫 Acceso Denegado</h2>
        <p>No tienes permisos para ver los reportes del sistema.</p>
      </div>
    );
  }

  return (
    <div className="reportes-container">
      <div className="view-header">
        <h2>📊 Reportes y Estadísticas</h2>
        <p>Análisis completo del sistema de carga eléctrica</p>
      </div>

      <div className="filtros-reportes">
        <div className="filtro-grupo">
          <label>📅 Período</label>
          <select value={filtroFecha} onChange={(e) => setFiltroFecha(e.target.value)}>
            <option value="ultimos7">Últimos 7 días</option>
            <option value="ultimos30">Últimos 30 días</option>
            <option value="ultimos90">Últimos 90 días</option>
            <option value="anual">Este año</option>
          </select>
        </div>

        <div className="filtro-grupo">
          <label>📈 Tipo de Reporte</label>
          <select value={tipoReporte} onChange={(e) => setTipoReporte(e.target.value)}>
            <option value="consumo">Consumo Energético</option>
            <option value="ingresos">Ingresos y Facturación</option>
            <option value="uso">Patrones de Uso</option>
            <option value="eficiencia">Eficiencia de Cargadores</option>
          </select>
        </div>
      </div>

      <div className="estadisticas-principales">
        <div className="stat-card-grande">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <span className="stat-number">{totalReservas}</span>
            <span className="stat-label">Total Reservas</span>
            <span className="stat-trend">↗️ +12% vs mes anterior</span>
          </div>
        </div>

        <div className="stat-card-grande">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <span className="stat-number">€{ingresosTotales.toFixed(2)}</span>
            <span className="stat-label">Ingresos Totales</span>
            <span className="stat-trend">↗️ +8% vs mes anterior</span>
          </div>
        </div>

        <div className="stat-card-grande">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <span className="stat-number">{reservas.reduce((sum, r) => sum + r.duracion, 0)}h</span>
            <span className="stat-label">Horas de Carga</span>
            <span className="stat-trend">↗️ +15% vs mes anterior</span>
          </div>
        </div>

        <div className="stat-card-grande">
          <div className="stat-icon">🌱</div>
          <div className="stat-content">
            <span className="stat-number">2.4T</span>
            <span className="stat-label">CO₂ Evitado</span>
            <span className="stat-trend">↗️ +20% vs mes anterior</span>
          </div>
        </div>
      </div>

      <div className="reportes-grid">
        <div className="reporte-card">
          <h3>🔌 Rendimiento por Cargador</h3>
          <div className="tabla-reporte">
            <table>
              <thead>
                <tr>
                  <th>Cargador</th>
                  <th>Reservas</th>
                  <th>Horas Uso</th>
                  <th>Ingresos</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(estadisticasPorCargador).slice(0, 5).map((cargador: any, index) => (
                  <tr key={index}>
                    <td>{cargador.nombre}</td>
                    <td>{cargador.reservas}</td>
                    <td>{cargador.horasUso}h</td>
                    <td>€{cargador.ingresos.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="reporte-card">
          <h3>⚡ Tipos de Recarga</h3>
          <div className="tipos-recarga">
            {Object.entries(estadisticasPorTipo).map(([tipo, stats]: [string, any]) => (
              <div key={tipo} className="tipo-stat">
                <div className="tipo-info">
                  <span className="tipo-nombre">{tipo}</span>
                  <span className="tipo-cantidad">{stats.cantidad} reservas</span>
                </div>
                <div className="tipo-ingresos">€{stats.ingresos.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="reporte-card">
          <h3>📅 Uso por Día de la Semana</h3>
          <div className="grafico-barras">
            {usosPorDia.map(dia => (
              <div key={dia.dia} className="barra-container">
                <div 
                  className="barra" 
                  style={{ 
                    height: `${(dia.reservas / Math.max(...usosPorDia.map(d => d.reservas))) * 100}%` 
                  }}
                ></div>
                <span className="barra-label">{dia.dia}</span>
                <span className="barra-valor">{dia.reservas}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="reporte-card">
          <h3>🌱 Impacto Ambiental</h3>
          <div className="impacto-ambiental">
            <div className="impacto-item">
              <span className="impacto-icon">🌿</span>
              <div className="impacto-info">
                <span className="impacto-valor">2,430 kg</span>
                <span className="impacto-label">CO₂ Evitado</span>
              </div>
            </div>
            <div className="impacto-item">
              <span className="impacto-icon">🔋</span>
              <div className="impacto-info">
                <span className="impacto-valor">15,640 kWh</span>
                <span className="impacto-label">Energía Limpia</span>
              </div>
            </div>
            <div className="impacto-item">
              <span className="impacto-icon">🌍</span>
              <div className="impacto-info">
                <span className="impacto-valor">98.2%</span>
                <span className="impacto-label">Eficiencia Verde</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="acciones-reportes">
        <button className="btn-exportar">📁 Exportar PDF</button>
        <button className="btn-exportar">📊 Exportar Excel</button>
        <button className="btn-exportar">📧 Programar Reporte</button>
      </div>
    </div>
  );
};

export default ReportesEstadisticas;