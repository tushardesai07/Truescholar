import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header-container">
      <div className="header-content">
        <div className="logo-container">
          <div className="logo-icon-wrapper">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#ff7b00" />
              <path d="M5 13.18V17.18C5 17.18 8 21.18 12 21.18C16 21.18 19 17.18 19 17.18V13.18L12 17L5 13.18Z" fill="#333" />
              <text x="5" y="28" fill="#ff7b00" fontSize="16" fontWeight="bold">ts</text>
            </svg>
          </div>
          <span className="logo-text">truescholar<span className="logo-highlight">AI</span></span>
        </div>

        <nav className="nav-links">
          <a href="#how-it-works" className="nav-link">How it works</a>
          <a href="#scholarships" className="nav-link">Scholarships</a>
          <a href="#leaderboard" className="nav-link">Leaderboard</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        <div className="header-actions">
          <a href="#login" className="login-link">Login</a>
          <button className="get-started-btn" onClick={() => window.location.href = '#register'}>
            Get Started <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
