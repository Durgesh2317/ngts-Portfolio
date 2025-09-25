import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  };

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
    document.body.classList.toggle('light-mode');
  };

  return (
    <header>
      <div className="logo">
        <h2>DURGESH</h2>
      </div>
      <div className="theme-toggle" onClick={toggleTheme}>
        <i className={isLightMode ? 'fas fa-sun' : 'fas fa-moon'}></i>
      </div>
      <div className="menu-toggle" onClick={toggleMenu}>
        <i className="fas fa-bars"></i>
      </div>
      <div className={`navbar ${isMenuActive ? 'active' : ''}`}>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
      <div className="button">
        <button className="btn">Hire Me</button>
      </div>
    </header>
  );
}

export default Header;
