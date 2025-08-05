import React from 'react';
import { Line } from 'react-chartjs-2'; // Usaremos Chart.js para las gráficas
import { Link } from 'react-router-dom'; // Para poder navegar entre páginas
import Header from '../atoms/Header'; // Importamos el Header
import './Salud.css'; // Asegúrate de crear un archivo CSS

// Datos de ejemplo para las gráficas (puedes reemplazarlos por datos dinámicos)
const heartRateData = {
  labels: ['12:00', '12:30', '13:00', '13:30', '14:00'],
  datasets: [
    {
      label: 'Frecuencia Cardiaca',
      data: [72, 75, 70, 80, 76],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      tension: 0.1,
    },
  ],
};

const spo2Data = {
  labels: ['12:00', '12:30', '13:00', '13:30', '14:00'],
  datasets: [
    {
      label: 'Frecuencia de Sangre (SpO2)',
      data: [95, 96, 97, 94, 95],
      borderColor: 'rgb(153, 102, 255)',
      backgroundColor: 'rgba(153, 102, 255, 0.2)',
      tension: 0.1,
    },
  ],
};

const Salud = () => {
  return (
    <div className="salud-container">
      {/* Aquí insertamos el Header que hemos creado */}
      <Header />

      {/* Contenedor de la gráfica de SpO2 (izquierda) */}
      <div className="graph-container left-container">
        <h2>Gráfica de Frecuencia de Sangre (SpO2)</h2>
        <Line data={spo2Data} />
      </div>

      {/* Contenedor de la gráfica de frecuencia cardíaca (derecha) */}
      <div className="graph-container right-container">
        <h2>Gráfica de Frecuencia Cardiaca</h2>
        <Line data={heartRateData} />
      </div>

      {/* Contenedor del estado de salud del paciente */}
     
    </div>
  );
};

export default Salud;
