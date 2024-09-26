import React, { useEffect, useState } from 'react';
import '../styles/navBar.css'; 
import logo1 from '../images/logos/logo1.svg';
import logo2 from '../images/logos/logo2.svg';
import logo3 from '../images/logos/logo3.svg';
import logo4 from '../images/logos/logo4.svg';
import logo5 from '../images/logos/logo5.svg';

function NavBar() {
  const [isOpen, setIsOpen] = useState(false); 
  const [currentLogo, setCurrentLogo] = useState('');
  const logos = [logo1, logo2, logo3, logo4, logo5];

  const toggleMenu = () => {
    setIsOpen(!isOpen); 
  };

  const pickRandomLogo = () => {
    return logos[Math.floor(Math.random() * logos.length)];
  };

  useEffect(() => {
    const selectedLogo = pickRandomLogo();
    setCurrentLogo(selectedLogo);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={currentLogo} alt="Logo" className="logo-image" />
      </div>
      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        <a href="/">Home</a>
        <a href="#about">About</a>
        <a href="/Register">Create User</a>
        <a href="/Login">Login</a>
        <a href="#contact">Contact Us</a>
      </div>
      <div className="hamburger" onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
}

export default NavBar;
