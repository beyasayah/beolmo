import React, { useEffect } from 'react';import './Account.css';
import accountBg from '../assets/pinterestcover.jpg';
const Account: React.FC = () => {

useEffect(() => {
    // 1. Quand on arrive sur la page Account : on bloque
    document.body.style.overflow = 'hidden';

    // 2. Quand on quitte la page (nettoyage) : on débloque
    return () => {
      document.body.style.overflow = 'auto';
    };
   }, []);

  return (

    <section className="account-page" style={{ backgroundImage: `url(${accountBg})` }}>
   <div className="account-form-container">
        <p className="Welcome-texte">Welcome Back</p>
<div className="champs">
    <div className="input-group">
      <span className="icon">✉</span>
      <input type="email" placeholder="Email" className="account-input" />
    </div>
    
    <div className="input-group">
{/* Pour le Password */}
<span className="icon">
  <svg width="19" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
</span>      <input type="password" placeholder="Password" className="account-input" />
    </div>
    </div>
   
    <p className="forgot-text">Forgot Password?</p>
    <p className="sign">You don't have an account? Sign Up</p>

    
    <p className="login-btn">Log In</p>
  </div>
</section>
  );
};

export default Account;

 