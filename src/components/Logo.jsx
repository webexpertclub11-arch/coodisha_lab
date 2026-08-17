import React from 'react';
import logo from '../assets/Coodisha_Labs_logo.svg';

const Logo = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <img 
        src={logo} 
        alt="Codisha Labs Logo" 
        style={{ height: '56px', width: 'auto', objectFit: 'contain' }} 
      />
    </div>
  );
};

export default Logo;
