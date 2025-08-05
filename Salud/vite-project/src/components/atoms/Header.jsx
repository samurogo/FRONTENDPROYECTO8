import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Asegúrate de importar tu archivo CSS

const Header = () => {
  return (
    <header className="main-header">
      <nav className="nav-container">
        <ul className="nav-list">
          <li className="nav-item">
            <Link to="/nueva-vista" className="nav-link">Inicio</Link>
          </li>
          <li className="nav-item">
            <Link to="/pacientee" className="nav-link">Paciente</Link>
          </li>
          <li className="nav-item">
            <Link to="/contacto-emergencias" className="nav-link">Contacto de Emergencia</Link>
          </li>
          <li className="nav-item">
            <Link to="/hospitales" className="nav-link">Hospitales</Link>
          </li>
          <li className="nav-item">
            <Link to="/salud" className="nav-link">Salud</Link>
          </li>
          <li className="nav-item">
            <Link to="/informacion" className="nav-link">Información</Link>
          </li>
          <li className="nav-item">
            <Link to="/" className="nav-link">Login</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
