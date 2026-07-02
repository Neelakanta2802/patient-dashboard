import React from 'react';
import './PatientList.css';

const PatientList = ({ patients, activePatientName, onSelectPatient }) => {
  return (
    <div className="card-panel patient-list-sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Patients</h2>
        <button className="search-btn" aria-label="Search patients">
          {/* Search Icon */}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="7.5" cy="7.5" r="6.5" stroke="#07263E" strokeWidth="2"/>
            <path d="M12 12L16.5 16.5" stroke="#07263E" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="patients-scroll-container">
        {patients.map((patient, index) => {
          const isActive = patient.name === activePatientName;
          return (
            <div 
              key={index} 
              className={`patient-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectPatient && onSelectPatient(patient)}
            >
              <img 
                src={patient.profile_picture} 
                alt={patient.name} 
                className="patient-avatar"
                onError={(e) => {
                  // Fallback avatar if url is unavailable or basic auth blocks it
                  e.target.src = `https://api.dicebear.com/7.x/adventurer-neutral/svg?seed=${patient.name}`;
                }}
              />
              <div className="patient-meta">
                <span className="patient-name">{patient.name}</span>
                <span className="patient-info">{patient.gender}, {patient.age}</span>
              </div>
              <button className="more-btn" aria-label="Patient options">
                {/* Horizontal 3 dots */}
                <svg width="18" height="4" viewBox="0 0 18 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="2" cy="2" r="2" fill="#07263E" />
                  <circle cx="9" cy="2" r="2" fill="#07263E" />
                  <circle cx="16" cy="2" r="2" fill="#07263E" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PatientList;
