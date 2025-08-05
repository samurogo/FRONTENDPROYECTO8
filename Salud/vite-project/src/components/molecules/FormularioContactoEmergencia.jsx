import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importamos useNavigate para redirigir
import InputField from '../atoms/InputField';
import Button from '../atoms/Button';
import AlertBox from '../atoms/AlertBox'; // Componente de alerta
import './FormularioContactoEmergencia.css';

const FormularioContactoEmergencia = () => {
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [phone1, setPhone1] = useState('');
  const [phone2, setPhone2] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [workplace, setWorkplace] = useState('');
  const [gender, setGender] = useState('');
  const [lada1, setLada1] = useState('+52'); // Lada de México
  const [lada2, setLada2] = useState('+52'); // Lada de México
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState(''); // 'error' o 'success'
  const [alertMessage, setAlertMessage] = useState('');

  const navigate = useNavigate(); // Usamos navigate para redirigir

  const isFormValid = () => {
    return (
      name &&
      lastname &&
      phone1 &&
      phone2 &&
      email &&
      address &&
      houseNumber &&
      workplace &&
      gender
    );
  };

  const handleSubmit = () => {
    if (isFormValid()) {
      setAlertType('success');
      setAlertMessage('Formulario enviado con éxito');
      setShowAlert(true);
      setTimeout(() => {
        navigate('/nueva-vista'); // Redirigimos a la nueva vista
      }, 2000); // Esperamos 2 segundos para que el usuario vea el mensaje de éxito
    } else {
      setAlertType('error');
      setAlertMessage('Por favor, completa todos los campos');
      setShowAlert(true);
    }
  };

  const handleNameChange = (e) => {
    const regex = /^[A-Za-z\s]*$/;
    if (regex.test(e.target.value)) {
      setName(e.target.value);
    }
  };

  const handleLastnameChange = (e) => {
    const regex = /^[A-Za-z\s]*$/;
    if (regex.test(e.target.value)) {
      setLastname(e.target.value);
    }
  };

  const handlePhoneChange = (e, setPhone) => {
    const phoneRegex = /^[0-9]*$/;
    const value = e.target.value;
    // Asegurarse de que no se excedan los 10 dígitos
    if (phoneRegex.test(value) && value.length <= 10) {
      setPhone(value);
    }
  };

  const handleEmailChange = (e) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    setEmail(e.target.value);
  };

  const handleWorkplaceChange = (e) => {
    const regex = /^[A-Za-z\s]*$/;
    if (regex.test(e.target.value)) {
      setWorkplace(e.target.value);
    }
  };

  return (
    <div className="registro-form">
      {showAlert && <AlertBox message={alertMessage} type={alertType} onClose={() => setShowAlert(false)} />}
      <div className="title-container">
        <h2>Contacto de Emergencia</h2>
        <img 
          src="./img/centro.gif" 
          alt="Gif de emergencia" 
          className="gif-icon" 
        />
      </div>
      
      <InputField
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={handleNameChange}
      />
      <InputField
        type="text"
        placeholder="Apellido"
        value={lastname}
        onChange={handleLastnameChange}
      />
      
      <div className="phone-container">
        <div className="lada-container">
          <label htmlFor="lada1">Lada</label>
          <select 
            id="lada1"
            value={lada1}
            onChange={(e) => setLada1(e.target.value)}
          >
            <option value="+52">+52 (México)</option>
            <option value="+1">+1 (EE.UU./Canadá)</option>
            <option value="+44">+44 (Reino Unido)</option>
            <option value="+34">+34 (España)</option>
            {/* Agrega más opciones según lo necesites */}
          </select>
        </div>

        <InputField
          type="text"
          placeholder="Número de celular 1"
          value={phone1}
          onChange={(e) => handlePhoneChange(e, setPhone1)}
          maxLength={10} // Limitar a 10 dígitos
        />
      </div>

      <div className="phone-container">
        <div className="lada-container">
          <label htmlFor="lada2">Lada</label>
          <select 
            id="lada2"
            value={lada2}
            onChange={(e) => setLada2(e.target.value)}
          >
            <option value="+52">+52 (México)</option>
            <option value="+1">+1 (EE.UU./Canadá)</option>
            <option value="+44">+44 (Reino Unido)</option>
            <option value="+34">+34 (España)</option>
            {/* Agrega más opciones según lo necesites */}
          </select>
        </div>
        <InputField
          type="text"
          placeholder="Número de celular 2"
          value={phone2}
          onChange={(e) => handlePhoneChange(e, setPhone2)}
          maxLength={10} // Limitar a 10 dígitos
        />
      </div>

      <InputField
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={handleEmailChange}
      />
      <InputField
        type="text"
        placeholder="Dirección"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <InputField
        type="text"
        placeholder="Número de casa"
        value={houseNumber}
        onChange={(e) => setHouseNumber(e.target.value)}
      />
      <InputField
        type="text"
        placeholder="Lugar donde trabaja"
        value={workplace}
        onChange={handleWorkplaceChange}
      />

      <div className="input-container">
        <label htmlFor="gender">Sexo</label>
        <select
          id="gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Selecciona</option>
          <option value="masculino">Masculino</option>
          <option value="femenino">Femenino</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <Button text="Enviar" onClick={handleSubmit} />
    </div>
  );
};

export default FormularioContactoEmergencia;
