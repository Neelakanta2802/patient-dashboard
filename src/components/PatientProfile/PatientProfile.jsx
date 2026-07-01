import React from 'react';
import './PatientProfile.css';

const PatientProfile = ({ patient }) => {
  if (!patient) {
    return (
      <div className="card-panel patient-profile-card">
        <p className="no-data">No patient selected</p>
      </div>
    );
  }

  // Format DOB helper
  const formatDate = (dateStr) => {
    // If standard "Month DD, YYYY" is provided, return as is
    return dateStr;
  };

  return (
    <div className="card-panel patient-profile-card">
      <div className="profile-header">
        <img 
          src={patient.profile_picture} 
          alt={patient.name} 
          className="profile-large-avatar"
          onError={(e) => {
            e.target.src = `https://api.dicebear.com/7.x/adventurer-neutral/svg?seed=${patient.name}`;
          }}
        />
        <h2 className="profile-fullname">{patient.name}</h2>
      </div>

      <div className="profile-details-list">
        {/* Date of Birth */}
        <div className="detail-item">
          <div className="detail-icon-container">
            {/* Calendar Icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="4" width="14" height="13" rx="2" stroke="#07263E" strokeWidth="2"/>
              <path d="M6 2V5M14 2V5" stroke="#07263E" strokeWidth="2" strokeLinecap="round"/>
              <path d="M3 8H17" stroke="#07263E" strokeWidth="2"/>
            </svg>
          </div>
          <div className="detail-content">
            <span className="detail-label">Date Of Birth</span>
            <span className="detail-value">{formatDate(patient.date_of_birth)}</span>
          </div>
        </div>

        {/* Gender */}
        <div className="detail-item">
          <div className="detail-icon-container">
            {/* Gender Icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="8" r="4" stroke="#07263E" strokeWidth="2"/>
              <path d="M10 12V18M7 15H13" stroke="#07263E" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="detail-content">
            <span className="detail-label">Gender</span>
            <span className="detail-value">{patient.gender}</span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="detail-item">
          <div className="detail-icon-container">
            {/* Phone Icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 13.5V16.5C17 17.0523 16.5523 17.5 16 17.5C8.8203 17.5 3 11.6797 3 4.5C3 3.94772 3.44772 3.5 4 3.5H7C7.55228 3.5 8 3.94772 8 4.5V7.5C8 8.05228 7.55228 8.5 7 8.5H5.5C6.5 10.8 8.5 12.8 10.8 13.8V12.3C10.8 11.7477 11.2477 11.3 11.8 11.3H14.8C15.3523 11.3 15.8 11.7477 15.8 12.3V13.5" stroke="#07263E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="detail-content">
            <span className="detail-label">Contact Info.</span>
            <span className="detail-value">{patient.phone_number}</span>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="detail-item">
          <div className="detail-icon-container">
            {/* Shield / Heart Icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="#07263E" strokeWidth="2"/>
              <path d="M10 6V14M6 10H14" stroke="#07263E" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="detail-content">
            <span className="detail-label">Emergency Contact</span>
            <span className="detail-value">{patient.emergency_contact}</span>
          </div>
        </div>

        {/* Emergency Contact Phone */}
        <div className="detail-item">
          <div className="detail-icon-container">
            {/* Phone Icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 13.5V16.5C17 17.0523 16.5523 17.5 16 17.5C8.8203 17.5 3 11.6797 3 4.5C3 3.94772 3.44772 3.5 4 3.5H7C7.55228 3.5 8 3.94772 8 4.5V7.5C8 8.05228 7.55228 8.5 7 8.5H5.5C6.5 10.8 8.5 12.8 10.8 13.8V12.3C10.8 11.7477 11.2477 11.3 11.8 11.3H14.8C15.3523 11.3 15.8 11.7477 15.8 12.3V13.5" stroke="#07263E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="detail-content">
            <span className="detail-label">Emergency Phone</span>
            <span className="detail-value">{patient.emergency_contact_phone}</span>
          </div>
        </div>

        {/* Insurance Provider */}
        <div className="detail-item">
          <div className="detail-icon-container">
            {/* Shield Icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 2L3 5V10C3 14.2 6 17.5 10 18.5C14 17.5 17 14.2 17 10V5L10 2Z" stroke="#07263E" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="detail-content">
            <span className="detail-label">Insurance Provider</span>
            <span className="detail-value">{patient.insurance_type}</span>
          </div>
        </div>
      </div>

      <div className="profile-action">
        <button className="show-info-btn">Show All Information</button>
      </div>
    </div>
  );
};

export default PatientProfile;
