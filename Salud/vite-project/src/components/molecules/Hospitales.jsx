import React from 'react';
import Header from '../atoms/Header'; // Importamos el Header (átomo)
import './Hospitales.css'; // Archivo CSS con los estilos

// Lista de hospitales y centros de salud
const hospitales = [
  {
    imagen: './img/sion.jpg',
    nombre: 'Hospital Centro Médico Sion',
    especialidad: 'Emergencias, Cirugía General',
    atencion: 4.5,
    direccion: 'Eliseo Palacios NUM. 1, Magisterial, 29078 Tuxtla Gutiérrez, Chis., México',
    numero: '+52 961 123 4567'
  },
  {
    imagen: './img/maza.jpg',
    nombre: 'Hospital General Dr. Jesús Gilberto Gómez Maza',
    especialidad: 'Emergencias, Cirugía General',
    atencion: 4.0,
    direccion: 'Libramiento Norte & Boulevard Centenario del Ejercito Mexicano S/N, Las Torres, 29045',
    numero: '961 617 4400'
  },
  {
    imagen: './img/caso.jpg',
    nombre: 'Centro Medico Caso',
    especialidad: 'Cardiología, Neurología',
    atencion: 4.8,
    direccion: 'Blvd. Lic. Salomon Gonzalez Blanco N. 105, Col. Parque Agroindustrial',
    numero: '961 145 9667'
  },
  {
    imagen: './img/is.jpg',
    nombre: 'ISSTECH [Hospital de Especialidades Vida Mejor]',
    especialidad: 'Oncología, Urología',
    atencion: 4.3,
    direccion: ' Juan Pablo II s/n, El Retiro',
    numero: '961 617 2050'
  },
  {
    imagen: './img/lu.jpg',
    nombre: 'Hospital San Lucas',
    especialidad: 'Oncología, Urología',
    atencion: 4.3,
    direccion: 'Carr. Tuxtla Villaflores Km 1.5, Coquelequixtán',
    numero: '961 291 0780'
  },
  {
    imagen: './img/hm.jpg',
    nombre: 'Hospital Manzur (Urgencias Médicas)',
    especialidad: 'Oncología, Urología',
    atencion: 4.3,
    direccion: '6a. Ote. Nte. #887, Las Delicias, 29000',
    numero: '961 688 2622'
  },
  {
    imagen: './img/centro.jpeg',
    nombre: 'Centro de Salud Tuxtla Gutiérrez',
    especialidad: 'Oncología, Urología',
    atencion: 4.3,
    direccion: 'Las Torres, 29045 Tuxtla Gutiérrez',
    numero: '961 612 0315'
  },
  {
    imagen: './img/arb.jpg',
    nombre: 'Hospital Arboledas',
    especialidad: 'Atención médica y servicios hospitalarios',
    atencion: 4.3,
    direccion: 'Calle 16A. Pte. Nte. 436, Bonampak',
    numero: '961 602 9586'
  },
  {
    imagen: './img/stm.png',
    nombre: 'Clínica Santa Morena',
    especialidad: 'Internistas, Medico general hematología, oncología, pediatría',
    atencion: 4.0,
    direccion: 'Calz. Ignacio Zaragoza 1785, Hidalgo',
    numero: '961 612 4023'
  }
];

const Hospitales = () => {
  return (
    <div>
      {/* Header */}
      <Header />

      <div className="hospitales-container">
        <h1>Hospitales y Contactos de Emergencia</h1>

        {/* Agregamos el GIF encima de la tabla */}
        <div className="gif-container">
          <img 
            src="/img/hospital.gif" 
            alt="Cargando" 
            className="hospitales-gif"
          />
        </div>

        {/* Tabla de hospitales */}
        <table className="hospitales-table">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre del Hospital</th>
              <th>Especialidad</th>
              <th>Calificación de Atención</th>
              <th>Dirección</th>
              <th>Número</th> {/* Nueva columna */}
            </tr>
          </thead>
          <tbody>
            {hospitales.map((hospital, index) => (
              <tr key={index}>
                <td>
                  <img src={hospital.imagen} alt={hospital.nombre} className="hospital-image" />
                </td>
                <td>{hospital.nombre}</td>
                <td>{hospital.especialidad}</td>
                <td className="star-rating">
                  {'★'.repeat(Math.round(hospital.atencion))}{'☆'.repeat(5 - Math.round(hospital.atencion))}
                </td>
                <td className="address">{hospital.direccion}</td>
                <td className="phone">{hospital.numero}</td> {/* Muestra el número */}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mapa de Tuxtla Gutiérrez */}
        <div className="map-container">
          <h2>Ubicación de Hospitales en Tuxtla Gutiérrez</h2>
          <iframe
            title="Mapa de Hospitales en Tuxtla Gutiérrez"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3794.151503476093!2d-93.12084272372684!3d16.75013698403819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ecd9046e4c4d77%3A0xd6e1a84e634b7e87!2sTuxtla%20Guti%C3%A9rrez%2C%20Chis.!5e0!3m2!1ses!2smx!4v1711378433709!5m2!1ses!2smx"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Hospitales;
