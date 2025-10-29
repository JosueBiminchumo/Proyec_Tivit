import './CSS/RegistroTicket.css'

function RegistroTicket (){

    return (
        <div className="page-container">
            {/* Encabezado / Barra de Navegación (Generalmente en otro componente, pero incluido aquí para contexto) */}
            <header className="header-nav">
                <div className="nav-brand">
                    <span className="nav-brand-icon">TIVIT</span>
                </div>
                <nav className="nav-links-container">
                    <a href="#" className="nav-link-active">Registrar Ticket</a>
                </nav>
                <div className="nav-user-info">
                    <span className="user-name">Juan Pérez</span>
                    <a href="#" className="user-action-link">
                        <span className="icon-ojo"></span> Mis Tickets
                    </a>
                    <a href="#" className="user-action-link">
                        <span className="icon-logout"></span>
                    </a>
                </div>
            </header>

            {/* Contenedor Principal de la Página */}
            <main className="main-content-container">
                
                {/* Formulario de Registro de Ticket */}
                <section className="form-section">
                    <h2 className="form-title">Registrar Solicitud de Soporte</h2>
                    <p className="form-instruction">Complete los siguientes campos para crear su ticket de soporte</p>
                    
                    <form className="support-ticket-form">
                        
                        {/* Campos de Solicitante y Correo */}
                        <div className="form-group-row">
                            <div className="form-field-container">
                                <label htmlFor="nombre" className="form-label">Nombre del Solicitante</label>
                                <input type="text" id="nombre" name="nombre" placeholder="Ingrese su nombre completo" className="form-input text-input" />
                            </div>
                            <div className="form-field-container">
                                <label htmlFor="correo" className="form-label">Correo Electrónico</label>
                                <input type="email" id="correo" name="correo" placeholder="correo@empresa.com" className="form-input text-input" />
                            </div>
                        </div>
                        
                        {/* Campo de Categoría */}
                        <div className="form-group-full">
                            <label htmlFor="categoria" className="form-label">Categoría del Problema</label>
                            <select id="categoria" name="categoria" className="form-input select-input">
                                <option value="" disabled>Selecciona una categoría</option>
                                {/* Opciones de categoría aquí */}
                            </select>
                        </div>
                        
                        {/* Campo de Descripción */}
                        <div className="form-group-full">
                            <label htmlFor="descripcion" className="form-label">Descripción del Problema</label>
                            <textarea id="descripcion" name="descripcion" rows="8" placeholder="Describa detalladamente el problema que está experimentando..." className="form-input textarea-input"></textarea>
                            <p className="form-helper-text">Sea lo más específico posible para una mejor asistencia</p>
                        </div>
                        
                        {/* Botones de Acción */}
                        <div className="form-actions">
                            <button type="submit" className="button button-submit">Enviar Ticket</button>
                            <button type="reset" className="button button-reset">Limpiar</button>
                        </div>
                    </form>
                </section>
                
                {/* Consejos para Mejor Soporte */}
                <aside className="sidebar-consejos">
                    <h3 className="sidebar-title">Consejos para Mejor Soporte</h3>
                    <ul className="consejos-list">
                        <li className="consejo-item">Sea **específico** en la descripción del problema</li>
                        <li className="consejo-item">Incluya **pasos para reproducir** el error</li>
                        <li className="consejo-item">Mencione **qué navegador está usando**</li>
                        <li className="consejo-item">Indique si el problema es **recurrente**</li>
                        <li className="consejo-item">Proporcione **capturas de pantalla** si es posible</li>
                    </ul>
                </aside>

            </main>
        </div>
    )
}

export default RegistroTicket