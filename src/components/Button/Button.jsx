import React from 'react';
import './Button.css';

const Button = ({ children, onClick, disabled, type = 'button' }) => {
  return (
    <button 
      type={type}
      className="btn"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;