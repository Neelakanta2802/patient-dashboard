import React from 'react';

const VitalsCard = ({ title, value, unit, status, icon, bgColor, statusType }) => {
  // Arrow icon based on status
  const renderStatusArrow = () => {
    if (statusType === 'high') {
      return (
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '6px' }}>
          <path d="M5 0L10 6H0L5 0Z" fill="#07263E"/>
        </svg>
      );
    } else if (statusType === 'low') {
      return (
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '6px', transform: 'rotate(180deg)' }}>
          <path d="M5 0L10 6H0L5 0Z" fill="#07263E"/>
        </svg>
      );
    }
    return null;
  };

  return (
    <div className="vitals-card" style={{ backgroundColor: bgColor }}>
      <div className="vitals-icon-container">
        {icon}
      </div>
      <div className="vitals-title">{title}</div>
      <div className="vitals-value">{value} <span className="vitals-unit">{unit}</span></div>
      <div className="vitals-status">
        {renderStatusArrow()}
        {status}
      </div>
    </div>
  );
};

export default VitalsCard;
