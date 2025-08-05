import React from 'react';
import RegistroForm from '../molecules/RegistroForm';  // Asegúrate de que la ruta sea correcta
import './RegistroPage.css';  // No olvides importar los estilos

const RegistroPage = () => {
  return (
    <div className="registro-page">
      {/* Lado izquierdo - Imagen */}
      <div className="registro-image">
      <img src="/img/latido.gif" alt="Animación Login" />
      </div>

      {/* Lado derecho - Formulario de Registro */}
      <div className="registro-content">
        <RegistroForm />
      </div>
    </div>
  );
};

export default RegistroPage;
