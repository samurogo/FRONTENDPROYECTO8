import React, { useState } from 'react';
import InputField from '../atoms/InputField';
import Button from '../atoms/Button';
import { Link, useNavigate } from 'react-router-dom';
import './LoginForm.css';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Estado para controlar la visibilidad de la contraseña
  const navigate = useNavigate();

  const handleLogin = () => {
    // Validar si los campos están vacíos
    if (!email.trim() || !password.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    // Validar formato del correo
    if (!email.includes('@')) {
      setError('Por favor, ingresa un correo válido.');
      return;
    }

    // Validar longitud de la contraseña (mínimo 8 caracteres)
    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    // Si todo está correcto, limpiar errores y proceder
    setError('');
    alert(`Correo: ${email}, Contraseña: ${password}`);

    // Redirigir al formulario del paciente
    navigate('/paciente');
  };

  return (
    <div className="login-form">
      <h2>Iniciar Sesión</h2>
      {error && <p className="error-message">{error}</p>}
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
          type={showPassword ? "text" : "password"} // Cambiar tipo según el estado
          placeholder="Contraseña"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError('');
          }}
        />
        <i 
          className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} // Cambiar ícono basado en el estado
          onClick={() => setShowPassword(!showPassword)} // Alternar visibilidad
          style={{ position: 'absolute', right: '10px', top: '45%', transform: 'translateY(-50%)', cursor: 'pointer', fontSize: '1.2em', color: '#007bff' }}
        />
      </div>
      <Button text="Iniciar sesión" onClick={handleLogin} />

      <div className="register-link">
        <p>
          ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
