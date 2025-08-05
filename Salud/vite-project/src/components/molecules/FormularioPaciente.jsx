import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importamos useNavigate para navegar a otra vista
import InputField from '../atoms/InputField';
import Button from '../atoms/Button';
import AlertBox from '../atoms/AlertBox'; // Importamos el componente AlertBox
import './FormularioPaciente.css';
import 'intl-tel-input/build/css/intlTelInput.css';
import intlTelInput from 'intl-tel-input';


const FormularioPaciente = () => {
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [phone, setPhone] = useState('');
  const [phonePrefix, setPhonePrefix] = useState('+52'); // Lada por defecto
  const [email, setEmail] = useState('');
  const [bloodType, setBloodType] = useState('');
  const [allergy, setAllergy] = useState('');
  const [allergyDetails, setAllergyDetails] = useState('');
  const [address, setAddress] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [insurance, setInsurance] = useState(false);
  const [image, setImage] = useState(null);
  const [birthDate, setBirthDate] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState(''); // 'error' o 'success'
  const [alertMessage, setAlertMessage] = useState('');

  const navigate = useNavigate(); // Inicializamos el hook para navegar

  // Función para verificar si todos los campos están completos
  const isFormValid = () => {
    return (
      name &&
      lastname &&
      phone &&
      email &&
      bloodType &&
      allergy &&
      address &&
      houseNumber &&
      birthDate &&
      (insurance !== null) &&
      (allergy === 'No' || allergyDetails) // Solo pide detalles de alergia si la respuesta es "Sí"
    );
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

  const handlePhoneChange = (e) => {
    const phoneRegex = /^[0-9]*$/; // Solo permite números
    if (phoneRegex.test(e.target.value) && e.target.value.length <= 10) {
      setPhone(e.target.value);
    }
  };

  const handleAllergyDetailsChange = (e) => {
    const regex = /^[A-Za-z\s]*$/; // Solo permite letras y espacios
    if (regex.test(e.target.value)) {
      setAllergyDetails(e.target.value);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleBirthDateChange = (e) => {
    const selectedDate = new Date(e.target.value);
    const age = new Date().getFullYear() - selectedDate.getFullYear();
    const dateString = e.target.value;

    // Validación para asegurarse de que la edad esté entre 0 y 103 años
    if (age >= 0 && age <= 103 && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(dateString)) {
      setBirthDate(e.target.value);
    } else {
      setAlertType('error');
      setAlertMessage('La fecha debe ser válida (0 a 103 años)');
      setShowAlert(true);
    }
  };

  const handleSubmit = () => {
    if (isFormValid()) {
      setAlertType('success');
      setAlertMessage('Datos guardados');
      setShowAlert(true);
      setTimeout(() => {
        navigate('/contacto-emergencia'); // Redirigimos a la vista de contacto de emergencia
      }, 2000); // Esperamos 2 segundos para que el usuario vea el mensaje de éxito
    } else {
      setAlertType('error');
      setAlertMessage('Por favor, llena todos los campos requeridos');
      setShowAlert(true);
    }
  };

  return (
    <div className="registro-foorm">
      {showAlert && <AlertBox message={alertMessage} type={alertType} onClose={() => setShowAlert(false)} />}
      <h2>Formulario de Paciente</h2>
      <img src="./img/reporte.gif" alt="Gif de emergencia" className="gif-iconn" />
      <InputField
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={handleNameChange}
      />
      <InputField
        type="text"
        placeholder="Apellidos"
        value={lastname}
        onChange={handleLastnameChange}
      />
      <div className="input-container">
        <label htmlFor="phone">Número de celular</label>
        <div className="phone-container">
          
          <select
            id="phonePrefix"
            value={phonePrefix}
            onChange={(e) => setPhonePrefix(e.target.value)}
          >
            <option value="+52">+52 (México)</option>
            <option value="01">01 (Otros países)</option>
          </select>
          <input
            type="text"
            id="phone"
            placeholder="Número celular"
            value={phone}
            onChange={handlePhoneChange}
            maxLength={10} // Limita a 10 dígitos
          />
        </div>
      </div>
      <InputField
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div className="input-container">
        <label htmlFor="bloodType">Tipo de sangre</label>
        <select
          id="bloodType"
          value={bloodType}
          onChange={(e) => setBloodType(e.target.value)}
        >
          <option value="">Selecciona un tipo de sangre</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
        </select>
      </div>
      <div className="input-container">
        <label htmlFor="allergy">¿Eres alérgico a algún medicamento?</label>
        <select
          id="allergy"
          value={allergy}
          onChange={(e) => setAllergy(e.target.value)}
        >
          <option value="">Selecciona una opción</option>
          <option value="Sí">Sí</option>
          <option value="No">No</option>
        </select>
      </div>
      {allergy === "Sí" && (
        <InputField
          type="text"
          placeholder="¿A qué medicamento eres alérgico?"
          value={allergyDetails}
          onChange={handleAllergyDetailsChange}
        />
      )}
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
      <div className="input-container">
        <label htmlFor="birthDate">Fecha de nacimiento</label>
        <input
          type="date"
          id="birthDate"
          value={birthDate}
          onChange={handleBirthDateChange}
        />
      </div>
      <div className="input-container">
        <label htmlFor="insurance">¿Cuenta con seguro médico?</label>
        <select
          id="insurance"
          value={insurance}
          onChange={(e) => setInsurance(e.target.value)}
        >
          <option value={null}>Selecciona una opción</option>
          <option value={true}>Sí</option>
          <option value={false}>No</option>
        </select>
      </div>

      <div className="input-container">
        <label htmlFor="image">Sube tu foto</label>
        <input
          type="file"
          id="image"
          className="input-image"
          onChange={handleImageUpload}
        />
        {image && <img src={image} alt="Imagen cargada" className="uploaded-image" />}
      </div>

      <Button text="Enviar" onClick={handleSubmit} />
    </div>
  );
};

export default FormularioPaciente;
