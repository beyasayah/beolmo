import React from 'react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Ajoute useLocation
import aisticker from '../assets/aisticker.png';
import papillon from '../assets/stickergris.png'

import './navbar.css'; // This tells the Navbar to use the styles you already wrote
 const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation(); 
  const [isOpen, setIsOpen] = useState(false); // État pour le menu
  
  // Track which sub-menu is open (e.g., 'VÊTEMENTS')
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);

  const handleClose = () => {
    setIsOpen(false);
    setActiveSubMenu(null);
  };

  const handleNav = (path: string) => {
    navigate(path);
    handleClose();
  };


  return (
    <nav className="navbar">
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        <div className={`bar ${isOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isOpen ? 'open' : ''}`}></div>
      </div>

      
    <>
  {/* 1. L'Overlay (fond noir semi-transparent) */}
  {isOpen && <div className="menu-overlay" onClick={handleClose}></div>}
      
      <div className={`menu-wrapper ${isOpen ? 'active' : ''}`}>

      <div className={`side-menu ${isOpen ? 'active' : ''}`}>
        <div className="close-icon" onClick={handleClose}>✕</div>
        
        <div className="menu-content">
          <p className="menu-header">MENU</p>
          <div className="search-wrapper">
  <input 
    type="text" 
    placeholder="Rechercher" 
    className="search-input"/>

  <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
         </div>     
         {/*ferme search wrapper*/}
              
          <span className="menu-item soldes" onClick={() => navigate('/soldes')}>SOLDES</span>
          <div 
            className={`menu-item category ${activeSubMenu === 'VÊTEMENTS' ? 'selected' : ''}`} 
            onClick={() => setActiveSubMenu('VÊTEMENTS')}
          > VÊTEMENTS </div>            
           
          <span className="menu-item" onClick={() => navigate('/shoes')}>CHAUSSURES</span>
          <span className="menu-item" onClick={() => navigate('/accessoires')}>ACCESSOIRES</span>
        </div> {/*ferme menu content*/}
        </div> {/*ferme side-menu*/}


        <div className={`sub-panel ${ activeSubMenu === 'VÊTEMENTS' ? 'active' : ''}`}>
          <div className="sub-panel-content">
            <span className="sub-item" onClick={() => handleNav('/clothes')}>Afficher tout</span>
            <span className="sub-item" onClick={() => handleNav('/jeans')}>Jeans <small className="new-tag">NEW</small></span>
            <span className="sub-item" onClick={() => handleNav('/robes')}>Robes</span>
            <span className="sub-item" onClick={() => handleNav('/pulls')}>Pulls & gilets</span>
            <span className="sub-item" onClick={() => handleNav('/clothes/t-shirts')}>T-shirts</span>
          </div>
        </div> { /*ferme sub-panel*/}


        </div> {/*ferme menu-wrapper*/}
        </>

       




      
     
     


      
      <div className="logo-container" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <h1 className="logo-text">BeolMo</h1>
      </div>

      <div className="nav-links">
        <span className="nav-item" onClick={() => navigate('/account')}>Account</span>
        <span className="nav-item">Wishlist</span>
        <img 
          src={aisticker} 
          alt="Sticker IA" 
          className="ai-sticker" 
          onClick={() => navigate('/ai-stylist')} 
          style={{ cursor: 'pointer' }}
        />
        {location.pathname === '/' && (
          <img src={papillon} className="papillon" alt="deco" />
        )}



      </div>
    </nav>
  );
};

export default Navbar;