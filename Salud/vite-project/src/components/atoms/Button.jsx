// src/components/atoms/Button.js
import React from 'react';

const Button = ({ text, onClick }) => {
  return (
    <button onClick={onClick} className="btn-submit">
      {text}
    </button>
  );
};

export default Button;
