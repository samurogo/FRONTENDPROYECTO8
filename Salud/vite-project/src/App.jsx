import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './components/pages/LoginPage';
import RegistroPage from './components/pages/RegistroPage';  // Importamos la página de registro
import FormularioPaciente from './components/molecules/FormularioPaciente'; // Asegúrate de que la ruta sea correcta
import FormularioContactoEmergencia from './components/molecules/FormularioContactoEmergencia';
import NuevaVista from './components/molecules/NuevaVista';
import Hospitales from './components/molecules/Hospitales';
import ContactoEmergencia from './components/molecules/ContactoEmergencia';
import Salud from './components/molecules/Salud';
import 'font-awesome/css/font-awesome.min.css';
import Pacientee from './components/molecules/Pacientee';
import Informacion from './components/molecules/Informacion';






const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/registro" element={<RegistroPage />} />  {/* Ruta de registro */}
        <Route path="/paciente" element={<FormularioPaciente />} />
        <Route path="/contacto-emergencia" element={<FormularioContactoEmergencia />} />
        <Route path="/nueva-vista" element={<NuevaVista />} />
        <Route path="/hospitales" element={<Hospitales />} />
        <Route path="/contacto-emergencias" element={<ContactoEmergencia />} />
        <Route path="/salud" element={<Salud />} />
        <Route path="/pacientee" element={<Pacientee/>} />
        <Route path="/informacion" element={<Informacion/>} />





      </Routes>
    </Router>
  );
};

export default App;
