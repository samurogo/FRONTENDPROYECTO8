// src/components/pages/LoginPage.js
import React from 'react';
import Login from '../organisms/Login';
import './LoginPage.css';


const LoginPage = () => {
  return (
    <div className="login-page">
      {/* Sección del GIF */}
      <div className="login-image">
        <img src="/img/latidoo.gif" alt="Animación Login" />
      </div>

      {/* Sección del formulario */}
      <div className="login-content">
        <Login />
      </div>
    </div>
  );
};

export default LoginPage;
