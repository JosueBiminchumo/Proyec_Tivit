import './CSS/Dashboard.css';

function Dashboard() {
  // Datos simulados (sin cambios)
  const ticketData = [
    { number: 'TKT-2024-001', user: 'Juan Perez', email: 'juan.perez@empresa.com', category: 'Hardware', status: 'Pendiente', description: 'Problema con el monitor principal' },
    { number: 'TKT-2024-002', user: 'Maria Garcia', email: 'maria.garcia@empresa.com', category: 'Software', status: 'En Proceso', description: 'Error en aplicación de nómina' },
    { number: 'TKT-2024-003', user: 'Carlos Lopez', email: 'carlos.lopez@empresa.com', category: 'Red', status: 'Resuelto', description: 'Conexión lenta a internet' },
    { number: 'TKT-2024-004', user: 'Ana Rodriguez', email: 'ana.rodriguez@empresa.com', category: 'Otro', status: 'Pendiente', description: 'Solicitud de nuevo software' },
    { number: 'TKT-2024-005', user: 'Pedro Martinez', email: 'pedro.martinez@empresa.com', category: 'Hardware', status: 'En Proceso', description: 'Teclado no funciona correctamente' },
  ];
  
  const getStatusClass = (status) => status.toLowerCase().replace(/\s/g, '-');
  const getCategoryClass = (category) => category.toLowerCase().replace(/\s/g, '-');

  return (
    <div className="dashboard-container">
      {/* 1. Encabezado (Header) */}
      <header className="dashboard-header">
        {/* NUEVO: Wrapper para limitar el ancho del header */}
        <div className="header-wrapper"> 
          <div className="logo">TIVIT</div>
          <div className="nav-links">
            <span>Admin</span>
            <span className="nav-item-active">Administrador</span>
            <span>Configuración</span>
            <span className="arrow-icon">{'->'}</span>
          </div>
        </div>
      </header>

      {/* 2. Contenido Principal */}
      <main className="dashboard-content">
        {/* NUEVO: Wrapper para limitar el ancho del contenido principal */}
        <div className="content-wrapper">

          {/* Tarjetas de Estadísticas */}
          <div className="stats-cards-grid">
            {/* Total Tickets */}
            <div className="stat-card total-tickets">
              <div className="card-icon icon-total"><span className="icon-placeholder">#</span></div>
              <div className="card-info">
                <span className="card-value">5</span>
                <span className="card-label">Total Tickets</span>
              </div>
            </div>
            
            {/* Pendientes */}
            <div className="stat-card pending">
              <div className="card-icon icon-pending"><span className="icon-placeholder">!</span></div>
              <div className="card-info">
                <span className="card-value">2</span>
                <span className="card-label">Pendientes</span>
              </div>
            </div>
            
            {/* En Proceso */}
            <div className="stat-card in-progress">
              <div className="card-icon icon-in-progress"><span className="icon-placeholder">↻</span></div>
              <div className="card-info">
                <span className="card-value">2</span>
                <span className="card-label">En Proceso</span>
              </div>
            </div>
            
            {/* Resueltos */}
            <div className="stat-card resolved">
              <div className="card-icon icon-resolved"><span className="icon-placeholder">✓</span></div>
              <div className="card-info">
                <span className="card-value">1</span>
                <span className="card-label">Resueltos</span>
              </div>
            </div>
          </div>

          {/* Sección de Acciones Rápidas */}
          <div className="quick-actions-bar">
            <h3 className="section-title">Acciones Rápidas</h3>
            <div className="action-buttons">
              <button className="btn btn-secondary">Actualizar</button>
              <button className="btn btn-secondary">Exportar Reporte</button>
            </div>
          </div>

          {/* Sección de Gestión de Tickets (Tabla) */}
          <div className="ticket-management-section">
            <h3 className="section-title">Gestión de Tickets</h3>
            <div className="table-container">
              <table className="tickets-table">
                <thead>
                  <tr>
                    <th>Número de Ticket</th>
                    <th>Usuario</th>
                    <th>Categoría</th>
                    <th>Estado</th>
                    <th>Descripción</th>
                    <th>Opciones</th>
                  </tr>
                </thead>
                <tbody>
                  {ticketData.map((ticket, index) => (
                    <tr key={index}>
                      <td className="ticket-number">{ticket.number}</td>
                      <td>
                        <strong className="user-name">{ticket.user}</strong>
                        <span className="user-email">{ticket.email}</span>
                      </td>
                      <td>
                        <span className={`tag category-${getCategoryClass(ticket.category)}`}>
                          {ticket.category}
                        </span>
                      </td>
                      <td>
                        <span className={`tag status-${getStatusClass(ticket.status)}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>{ticket.description}</td>
                      <td className="options-cell">
                        {/* Lógica de botones basada en el estado */}
                        {ticket.status === 'Pendiente' || ticket.status === 'En Proceso' ? (
                          <>
                            <button className="btn-option btn-in-process">En Proceso</button>
                            <button className="btn-option btn-resolve">Resuelto</button>
                          </>
                        ) : (
                          <span className="completed-status-tag">Completado</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div> {/* Cierra .content-wrapper */}
      </main>
    </div>
  );
}

export default Dashboard;