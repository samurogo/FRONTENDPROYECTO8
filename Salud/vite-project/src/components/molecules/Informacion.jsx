import React, { useState } from 'react';
import Header from '../atoms/Header'; // Importamos el Header
import './Informacion.css'; // Asegúrate de tener un archivo CSS para estilos

const Informacion = () => {
  const [tomaMedicamentos, setTomaMedicamentos] = useState(false);
  const [medicamentos, setMedicamentos] = useState('');
  const [esAlergico, setEsAlergico] = useState(false);
  const [alergias, setAlergias] = useState('');
  const [altura, setAltura] = useState('');
  const [controlMedicamentos, setControlMedicamentos] = useState(false);
  const [acudeDoctor, setAcudeDoctor] = useState(false);
  const [chequeoRutina, setChequeoRutina] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      tomaMedicamentos,
      medicamentos,
      esAlergico,
      alergias,
      altura,
      controlMedicamentos,
      acudeDoctor,
      chequeoRutina
    });
    alert("Información guardada correctamente");
  };

  const handleMedicamentosChange = (e) => {
    const value = e.target.value;
    if (/^[a-zA-Z\s]*$/.test(value)) { // Solo permite letras y espacios
      setMedicamentos(value);
    }
  };

  const handleAlergiasChange = (e) => {
    const value = e.target.value;
    if (/^[a-zA-Z\s]*$/.test(value)) { // Solo permite letras y espacios
      setAlergias(value);
    }
  };

  return (
    <div>
      <Header />
      <div className="main-container">
        <div className="infoPage-container">
          <h2>Información Médica</h2>
          <form onSubmit={handleSubmit} className="infoPage-form">
            <label>
              ¿Toma algún medicamento?
              <select onChange={(e) => setTomaMedicamentos(e.target.value === "si")}>
                <option value="no">No</option>
                <option value="si">Sí</option>
              </select>
            </label>
            {tomaMedicamentos && (
              <input 
                type="text" 
                placeholder="Ingrese los medicamentos" 
                value={medicamentos} 
                onChange={handleMedicamentosChange} 
              />
            )}

            <label>
              ¿Es alérgico a algún medicamento?
              <select onChange={(e) => setEsAlergico(e.target.value === "si")}>
                <option value="no">No</option>
                <option value="si">Sí</option>
              </select>
            </label>
            {esAlergico && (
              <input 
                type="text" 
                placeholder="Ingrese las alergias" 
                value={alergias} 
                onChange={handleAlergiasChange} 
              />
            )}

            <label>
              Altura (cm):
              <input 
                type="number" 
                placeholder="Ingrese su altura" 
                value={altura} 
                onChange={(e) => setAltura(e.target.value)} 
              />
            </label>

            <label>
              ¿Lleva algún control de medicamentos?
              <select onChange={(e) => setControlMedicamentos(e.target.value === "si")}>
                <option value="no">No</option>
                <option value="si">Sí</option>
              </select>
            </label>

            <label>
              ¿Acude constantemente al doctor?
              <select onChange={(e) => setAcudeDoctor(e.target.value === "si")}>
                <option value="no">No</option>
                <option value="si">Sí</option>
              </select>
            </label>

            <label>
              ¿Lleva algún chequeo de rutina?
              <select onChange={(e) => setChequeoRutina(e.target.value === "si")}>
                <option value="no">No</option>
                <option value="si">Sí</option>
              </select>
            </label>

            <button type="submit">Guardar Información</button>
          </form>
        </div>

        <div className="advice-container">
          <h3>Consejos para el cuidado de la salud</h3>
          <p>Es importante que realices chequeos médicos regularmente para prevenir posibles complicaciones de salud. Aquí tienes algunos consejos para mantener tu bienestar:</p>
          <ul>
            <li>Mantén una dieta equilibrada y rica en nutrientes.</li>
            <li>Haz ejercicio regularmente para mejorar tu circulación y salud cardiovascular.</li>
            <li>Evita el estrés y busca momentos para relajarte.</li>
            <li>Realiza chequeos rutinarios para controlar tu presión arterial y niveles de oxígeno en sangre.</li>
            <li>En caso de cualquier cambio significativo en tu salud, consulta a un profesional médico.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Informacion;
