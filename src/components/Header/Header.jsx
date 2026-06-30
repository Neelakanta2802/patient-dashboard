import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        {/* Tech.Care Logo Icon */}
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#01F0D0" />
          <path d="M16 8V24M8 16H24" stroke="#07263E" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="logo-text">Tech<span className="logo-dot">.</span>Care</span>
      </div>

      <nav className="navbar-links">
        <a href="#overview" className="nav-item">
          <svg className="nav-icon" width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 8.5H15M8 1.5V15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Overview
        </a>
        <a href="#patients" className="nav-item active">
          <svg className="nav-icon" width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 1C5.13401 1 2 4.13401 2 8C2 11.866 5.13401 15 9 15C12.866 15 16 11.866 16 8C16 4.13401 12.866 1 9 1Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M6 8C6 7.44772 6.44772 7 7 7H11C11.5523 7 12 7.44772 12 8C12 8.55228 11.5523 9 11 9H7C6.44772 9 6 8.55228 6 8Z" fill="currentColor"/>
          </svg>
          Patients
        </a>
        <a href="#schedule" className="nav-item">
          <svg className="nav-icon" width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1.5" y="2.5" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M4.5 1V3M10.5 1V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Schedule
        </a>
        <a href="#message" className="nav-item">
          <svg className="nav-icon" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 3C1.5 2.17157 2.17157 1.5 3 1.5H14C14.8284 1.5 15.5 2.17157 15.5 3V11C15.5 11.8284 14.8284 12.5 14 12.5H6.5L2.5 15.5V12.5C1.94772 12.5 1.5 12.0523 1.5 11.5V3Z" stroke="currentColor" strokeWidth="2"/>
          </svg>
          Message
        </a>
        <a href="#transactions" className="nav-item">
          <svg className="nav-icon" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1.5" y="3.5" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="2"/>
            <circle cx="8.5" cy="8" r="2" stroke="currentColor" strokeWidth="2"/>
          </svg>
          Transactions
        </a>
      </nav>

      <div className="navbar-doctor">
        <div className="doctor-info">
          {/* Fictional Doctor Portrait */}
          <img 
            className="doctor-avatar" 
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=100&h=100&q=80" 
            alt="Dr. Jose Simmons" 
          />
          <div className="doctor-details">
            <span className="doctor-name">Dr. Jose Simmons</span>
            <span className="doctor-title">General Practitioner</span>
          </div>
        </div>
        <div className="divider-vertical"></div>
        <div className="doctor-actions">
          {/* Settings Icon */}
          <button className="icon-btn" aria-label="Settings">
            <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.5 13C11.1569 13 12.5 11.6569 12.5 10C12.5 8.34315 11.1569 7 9.5 7C7.84315 7 6.5 8.34315 6.5 10C6.5 11.6569 7.84315 13 9.5 13Z" stroke="#07263E" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M15.5 10C15.5 9.4 15.8 8.8 16.3 8.4C16.8 8 16.9 7.4 16.7 6.8L15.9 5.2C15.6 4.7 15 4.5 14.5 4.8C14 5.1 13.4 5 13 4.5C12.6 4 12 3.8 11.4 3.8H9.6C9 3.8 8.4 4 8 4.5C7.6 5 7 5.1 6.5 4.8C6 4.5 5.4 4.7 5.1 5.2L4.3 6.8C4.1 7.4 4.2 8 4.7 8.4C5.2 8.8 5.5 9.4 5.5 10C5.5 10.6 5.2 11.2 4.7 11.6C4.2 12 4.1 12.6 4.3 13.2L5.1 14.8C5.4 15.3 6 15.5 6.5 15.2C7 14.9 7.6 15 8 15.5C8.4 16 9 16.2 9.6 16.2H11.4C12 16.2 12.6 16 13 15.5C13.4 15 14 14.9 14.5 15.2C15 15.5 15.6 15.3 15.9 14.8L16.7 13.2C16.9 12.6 16.8 12 16.3 11.6C15.8 11.2 15.5 10.6 15.5 10Z" stroke="#07263E" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </button>
          {/* More Settings Icon (three vertical dots) */}
          <button className="icon-btn" aria-label="More options">
            <svg width="4" height="18" viewBox="0 0 4 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="2" cy="2" r="2" fill="#07263E" />
              <circle cx="2" cy="9" r="2" fill="#07263E" />
              <circle cx="2" cy="16" r="2" fill="#07263E" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
