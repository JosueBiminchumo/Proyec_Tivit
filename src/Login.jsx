import './CSS/login.css'

function Login (){

    return (
      <div className="container">
      
        {/* === SECCIÓN DEL LOGO === */}
        <div className="logo">
          <div className="icon">
            <img
              // Asegúrate de usar esta URL del icono (o la de tu imagen)
              src="https://cdn-icons-png.flaticon.com/512/1828/1828504.png"
              alt="TIVIT Logo"
            />
          </div>
          <h1>TIVIT</h1>
          <p>Sistema de Gestión de Tickets</p> {/* Este es el texto que se superpone */}
        </div>

        {/* === CAJA DE LOGIN === */}
        <div className="login-box">
          <h2>Iniciar Sesión</h2> {/* Este es el otro texto que se superpone */}
          <form>
            <label htmlFor="usuario">Usuario</label>
            <div className="input-group">
              <span className="icon">👤</span>
              <input
                type="text"
                id="usuario"
                placeholder="Ingrese su usuario"
                required
              />
            </div>

            <label htmlFor="password">Contraseña</label>
            <div className="input-group">
              <span className="icon">🔒</span>
              <input
                type="password"
                id="password"
                placeholder="Ingrese su contraseña"
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              Iniciar Sesión
            </button>
            <button type="button" className="btn-secondary">
              Registrar Nuevo Usuario
            </button>
          </form>
        </div>
      </div>
    )
}

export default Login