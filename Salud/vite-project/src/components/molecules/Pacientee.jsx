import React, { useState } from 'react';
import './Pacientee.css';
import Header from '../atoms/Header'; // Importa el componente Header
import axios from 'axios';

const Paciente = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Aquí puedes simular datos del paciente
  const paciente = {
    nombre: 'Juan',
    apellido: 'Pérez',
    fechaNacimiento: '1990-05-15',
    peso: '70 kg',
    altura: '1.75 m',
    numeroCelular: '+52 123 456 7890',
    alergias: 'Penicilina',
    medicamento: 'Ibuprofeno',
    direccion: 'Calle Ficticia 123',
    numeroCasa: '101'
  };

  // Función para manejar el envío del correo
  const sendAlert = async () => {
    setLoading(true);
    setError('');

    try {
      // Configura los datos para enviar al servidor de alertas
      const response = await axios.post('http://localhost:3002/api/send-alert', {
        name: paciente.nombre, // Nombre del paciente
        email: '231183@ids.upchiapas.edu.mx', // El correo a enviar (puedes modificar esto)
        phoneNumber: '+528144384806', // Número de celular del paciente
        situation: 'alerta', // Asegúrate de enviar 'alerta' aquí
      });
      alert('Alerta enviada exitosamente');
    } catch (err) {
      setError('Hubo un problema al enviar la alerta');
      console.error('Error al enviar el correo:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paciente-container">
      {/* Aquí insertamos el Header que hemos creado */}
      <Header />
      <div className="paciente-content">
        <h2>Datos del Paciente</h2>
        <div className="paciente-details">
          <p><strong>Nombre:</strong> {paciente.nombre} {paciente.apellido}</p>
          <p><strong>Fecha de Nacimiento:</strong> {paciente.fechaNacimiento}</p>
          <p><strong>Peso:</strong> {paciente.peso}</p>
          <p><strong>Altura:</strong> {paciente.altura}</p>
          <p><strong>Número de Celular:</strong> {paciente.numeroCelular}</p>
          <p><strong>Alergias:</strong> {paciente.alergias}</p>
          <p><strong>Medicamento:</strong> {paciente.medicamento}</p>
          <p><strong>Dirección:</strong> {paciente.direccion}</p>
          <p><strong>Número de Casa:</strong> {paciente.numeroCasa}</p>
        </div>
        {/* Agregar el botón para enviar la alerta */}
        <div className="alerta-container">
          <button onClick={sendAlert} disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar Alerta'}
          </button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default Paciente;
