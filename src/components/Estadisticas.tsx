import React from 'react';

interface EstadisticasProps {
  consumoTotal?: string;
  co2Ahorrado?: string;
  cargadoresActivos?: number;
  sesionesHoy?: number;
}

const Estadisticas: React.FC<EstadisticasProps> = ({
  consumoTotal = "482.5 kWh",
  co2Ahorrado = "1,204 kg",
  cargadoresActivos = 24,
  sesionesHoy = 89
}) => {
  const stats = [
    {
      title: "Consumo Total",
      value: consumoTotal,
      icon: "⚡",
      color: "var(--primary-color)",
      background: "var(--primary-light)"
    },
    {
      title: "CO2 Ahorrado",
      value: co2Ahorrado,
      icon: "🌱", 
      color: "var(--primary-color)",
      background: "var(--primary-light)"
    },
    {
      title: "Cargadores Activos",
      value: cargadoresActivos.toString(),
      icon: "🔋",
      color: "var(--secondary-color)",
      background: "rgba(59, 130, 246, 0.1)"
    },
    {
      title: "Sesiones Hoy",
      value: sesionesHoy.toString(),
      icon: "📊",
      color: "var(--accent-color)",
      background: "rgba(245, 158, 11, 0.1)"
    }
  ];

  return (
    <div className="stats-container">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="stat-card"
          style={{
            background: `linear-gradient(135deg, ${stat.background} 0%, rgba(255,255,255,0.8) 100%)`,
            borderLeft: `4px solid ${stat.color}`
          }}
        >
          <div className="stat-header">
            <span className="stat-icon" style={{ fontSize: '1.5rem' }}>{stat.icon}</span>
            <span className="stat-title">{stat.title}</span>
          </div>
          <div className="stat-value" style={{ color: stat.color }}>
            {stat.value}
          </div>
        </div>
      ))}
      
      <div className="stats-summary">
        <h4>Resumen del Sistema</h4>
        <div className="summary-item">
          <span>Eficiencia promedio:</span>
          <strong>94.2%</strong>
        </div>
        <div className="summary-item">
          <span>Tiempo promedio de carga:</span>
          <strong>2.4h</strong>
        </div>
        <div className="summary-item">
          <span>Red activa:</span>
          <strong style={{ color: 'var(--primary-color)' }}>99.1%</strong>
        </div>
      </div>
    </div>
  );
};

export default Estadisticas;