import React from 'react';
import { Link } from 'react-router-dom'; // Importar Link para el enrutamiento

const Navbar = ({ total, formatearPrecio }) => {
  
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3 sticky-top">
      <div className="container">
        {/* Usamos Link para la marca */}
        <Link className="navbar-brand" to="/">
          🍕 Pizzería Mamma Mia!
        </Link>
        <div className="d-flex">
          <ul className="navbar-nav flex-row">
            
            <li className="nav-item">
              {/* Usamos Link para la navegación de Inicio */}
              <Link to="/" className="btn btn-outline-light mx-1 d-flex align-items-center">
                <i className="bi bi-house-door me-2"></i>
                <span>Inicio</span>
              </Link>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-person-circle me-2"></i>
                    <span>Perfil</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-box-arrow-right me-2"></i>
                    <span>Cerrar Sesión</span>
                  </button>
                </li>
              </>
            ) : (
              <>
                {/* Usamos Link para Iniciar Sesión y Registrarse */}
                <li className="nav-item">
                  <Link to="/login" className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    <span>Iniciar Sesión</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/registro" className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-person-plus me-2"></i>
                    <span>Registrarse</span>
                  </Link>
                </li>
              </>
            )}

            <li className="nav-item">
              {/* Usamos Link para el carrito */}
              <Link to="/carrito" className="btn btn-success mx-1 d-flex align-items-center">
                <i className="bi bi-cart me-2"></i>
                <span>Total: ${formatearPrecio(total)}</span>
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;