import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate para la navegación
import InputField from '../atoms/InputField';
import Button from '../atoms/Button';
import { Resend } from 'resend';  // Asegúrate de que sea 'Resend' y no 'Reenviar'

import './RegistroForm.css';

const RegistroForm = () => {
  const navigate = useNavigate(); // Crea el hook de navegación
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordStrengthClass, setPasswordStrengthClass] = useState('');
  const [passwordRequirementsMessage, setPasswordRequirementsMessage] = useState('');
  const [passwordMismatchMessage, setPasswordMismatchMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Nuevo estado para visibilidad de contraseña
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // Nuevo estado para confirmar contraseña

  const validatePassword = (password) => {
    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (password.length < 5) {
      setPasswordStrengthClass('password-weak');
      setPasswordMessage('Muy fácil');
      setPasswordRequirementsMessage('');
    } else if (password.length >= 5 && password.length <= 7) {
      setPasswordStrengthClass('password-medium');
      setPasswordMessage('Poco segura');
      setPasswordRequirementsMessage('');
    } else if (strongPasswordRegex.test(password)) {
      setPasswordStrengthClass('password-strong');
      setPasswordMessage('Segura');
      setPasswordRequirementsMessage('');
    } else {
      setPasswordStrengthClass('password-medium');
      setPasswordMessage('Poco segura');
      setPasswordRequirementsMessage('La contraseña debe llevar mayúsculas, minúsculas, números y símbolos.');
    }
  };

  const handleRegister = async () => {
    setError(''); // Limpiar mensajes de error previos
    setPasswordMismatchMessage('');
  
    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    
    if (!name.trim() || !nameRegex.test(name)) {
      setError('El nombre solo debe contener letras y espacios.');
      return; 
    }
  
    if (!email.trim().includes('@') || !/\S+@\S+\.\S+/.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
  
    if (password.trim().length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
  
    if (password.trim() !== confirmPassword.trim()) {
      setPasswordMismatchMessage('Las contraseñas no coinciden.');
      return;
    }
  
    try {
      // Llamada al backend para enviar el correo de confirmación
      const response = await fetch('http://localhost:3001/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(), // Asegurar que no haya espacios en blanco innecesarios
          email: email.trim(),
          situation: 'registro', // Indicar que es un registro
        }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        alert('Registro exitoso. Revisa tu correo para la confirmación.');
        navigate('/'); // Redirigir al login después de registrarse
      } else {
        setError(data.message || 'Hubo un error en el registro.');
      }
    } catch (error) {
      console.error('Error al hacer la solicitud:', error);
      setError('Error de conexión con el servidor. Inténtalo más tarde.');
    }
  };
  
  


  return (
    <div className="registro-form">
      <h2>Regístrate</h2>
      {error && <p className="error-message">{error}</p>}

      <InputField
        type="text"
        placeholder="Nombre completo"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setError('');
        }}
        pattern="^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$"
      />

      <InputField
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError('');
        }}
      />

      <div className="password-container">
        <InputField
          type={showPassword ? "text" : "password"}
          placeholder="Contraseña"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            validatePassword(e.target.value);
            setError('');
          }}
        />
        <i
          className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} // Cambiar ícono basado en el estado
          onClick={() => setShowPassword(!showPassword)} // Alternar visibilidad
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            cursor: 'pointer',
            fontSize: '1.5em',
            color: '#007bff',
          }}
        />
      </div>

      {password && (
        <div className={`password-strength ${passwordStrengthClass}`}>
          <span></span>
        </div>
      )}

      {password && <p className="password-message">{passwordMessage}</p>}
      {password && <p className="password-requirements">{passwordRequirementsMessage}</p>}

      <div className="password-container">
        <InputField
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirmar contraseña"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setError('');
          }}
        />
        <i
          className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`} // Cambiar ícono basado en el estado
          onClick={() => setShowConfirmPassword(!showConfirmPassword)} // Alternar visibilidad
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            cursor: 'pointer',
            fontSize: '1.5em',
            color: '#007bff',
          }}
        />
      </div>

      {confirmPassword && (
        <div className={`password-strength ${passwordStrengthClass}`}>
          <span></span>
        </div>
      )}

      {passwordMismatchMessage && <p className="password-mismatch">{passwordMismatchMessage}</p>}

      <Button text="Registrarse" onClick={handleRegister} />

      {/* Enlace para regresar al login */}
      <p>
        ¿Ya tienes cuenta? <span onClick={() => navigate('/')} className="link">Regresar</span>
      </p>
    </div>
  );
};

export default RegistroForm;
