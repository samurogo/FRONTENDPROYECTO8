// src/components/AlertBox.js
import React from 'react';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa'; // Usamos íconos de react-icons
import './AlertBox.css';

const AlertBox = ({ message, type, onClose }) => {
  return (
    <div className={`alert-box ${type}`}>
      <div className="alert-content">
        <span className="alert-icon">
          {type === 'error' ? <FaTimesCircle /> : <FaCheckCircle />}
        </span>
        <span className="alert-message">{message}</span>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
    </div>
  );
};

export default AlertBox;
