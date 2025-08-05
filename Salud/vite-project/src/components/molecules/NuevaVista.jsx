import React, { useRef, useEffect } from 'react';
import Header from '../atoms/Header'; // Importamos el Header (átomo)
import './NuevaVista.css'; // Importamos el archivo CSS para los estilos
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from 'chart.js';

// Registrar todos los elementos necesarios
ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

const NuevaVista = () => {
  // Crear referencia para el gráfico
  const chartRef = useRef(null);

  // Datos para la gráfica
  const data = {
    labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30'],
    datasets: [
      {
        label: 'Frecuencia Cardíaca',
        data: [72, 75, 78, 74, 77, 80, 72],
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        pointBorderColor: 'rgba(75, 192, 192, 1)',
        pointBackgroundColor: 'rgba(75, 192, 192, 1)',
        pointRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Gráfico de Frecuencia Cardíaca',
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Tiempo',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Frecuencia Cardíaca',
        },
      },
    },
  };

  // Limpiar gráfico al desmontarse
  useEffect(() => {
    return () => {
      if (chartRef.current) {
        const chartInstance = chartRef.current.chartInstance;
        if (chartInstance) {
          chartInstance.destroy();
        }
      }
    };
  }, []);

  return (
    <div>
      {/* Aquí insertamos el Header que hemos creado */}
      <Header />

      <div className="content">
        {/* Aquí añadimos el GIF de bienvenida */}
        <div className="welcome-container">
          <img src="/img/cel.gif" alt="Welcome" className="welcome-gif" />
          <h1>Bienvenido a la nueva vista</h1>
        </div>

        <div className="info-container">
          {/* Contenedor de la información del paciente */}
          <div className="patient-info">
            <h2>Información del Paciente</h2>
            <p><strong>Nombre:</strong> Angel Gabriel Garcia Samayoa</p>
            <p><strong>Alergias:</strong> No</p>
            <p><strong>Alergico a algún medicamento:</strong> No</p>
            <p><strong>Número de celular:</strong> 123-456-7890</p>
            <p><strong>Número de emergencia:</strong> 987-654-3210</p>
          </div>

          {/* Contenedor de la información del contacto de emergencia */}
          <div className="emergency-contact">
            {/* Añadimos el GIF */}
            <img src="/img/cont.gif" alt="Emergency Icon" className="emergency-gif" />
            <h2>Contacto de Emergencia</h2>
            <p><strong>Nombre:</strong> Maria Garcia</p>
            <p><strong>Relación:</strong> Madre</p>
            <p><strong>Número de celular:</strong> 555-123-4567</p>
            <p><strong>Número de emergencia:</strong> 555-987-6543</p>
          </div>
          {/* Contenedor de la información de salud */}
          
        </div>

        {/* Aquí añadimos el gráfico */}
        <div className="chart-container">
          <Line ref={chartRef} data={data} options={options} />
        </div>
        <div className="health-info">
            <h2>Información de Salud</h2>
            <p><strong>Estado actual:</strong> Normal</p>
            <p><strong>Media (promedio):</strong> 95.87 lpm</p>
            <p><strong>Desviación estándar:</strong> 3.03</p>
            <p><strong>Margen de error (95%):</strong> ±1.08 lpm</p>
            <h3>Rangos de Frecuencia Cardiaca:</h3>
            <ul>
              <li><strong>Menor a 60 lpm:</strong> Baja</li>
              <li><strong>60 a 100 lpm:</strong> Normal</li>
              <li><strong>Mayor a 100 lpm:</strong> Alta</li>
            </ul>
          </div>
      </div>
    </div>
  );
};

export default NuevaVista;
