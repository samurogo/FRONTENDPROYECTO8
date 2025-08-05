import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importamos el hook useNavigate
import Header from '../atoms/Header'; // Asegúrate de importar el Header correctamente
import './ContactoEmergencia.css'; // Asegúrate de importar tu archivo CSS

const ContactoEmergencia = () => {
  // Estado para manejar los contactos de emergencia
  const [contactos, setContactos] = useState([

  ]);

  // Redireccionar al usuario
  const navigate = useNavigate();

  // Función para agregar un nuevo contacto
  const agregarContacto = () => {
    // Redirigir a la vista de contacto-emergencia
    navigate('/contacto-emergencia');
  };

  return (
    <div className="contacto-emergencia-container">
      {/* Aquí inserta el Header */}
      <Header />

      <div className="info-containers">
        {/* Contenedor de la información del paciente */}
        <div className="patient-info-container">
          {/* GIF encima del título */}
          <img src="/img/sirena.gif" alt="Patient Info GIF" className="info-gif" />
          <h2>Información del Paciente</h2>
          <p><strong>Nombre:</strong> Angel Gabriel Garcia Samayoa</p>
          <p><strong>Alergias:</strong> No</p>
          <p><strong>Alergico a algún medicamento:</strong> No</p>
          <p><strong>Número de celular:</strong> 123-456-7890</p>
          <p><strong>Número de emergencia:</strong> 987-654-3210</p>
        </div>

        {/* Contenedor de la información del contacto de emergencia */}
        <div className="emergency-contact-container">
          {/* GIF encima del título */}
          <img src="/img/sirena.gif" alt="Emergency Contact GIF" className="info-gif" />
          <h2>Contacto de Emergencia</h2>
          <p><strong>Nombre:</strong> Maria Garcia</p>
          <p><strong>Relación:</strong> Madre</p>
          <p><strong>Número de celular:</strong> 555-123-4567</p>
          <p><strong>Número de emergencia:</strong> 555-987-6543</p>
        </div>
      </div>

      {/* Botón fuera del contenedor principal */}
      <div className="agregar-btn-container">
        <button className="agregar-btn" onClick={agregarContacto}>
          Agregar un contacto nuevo
        </button>
      </div>
    </div>
  );
};

export default ContactoEmergencia;
