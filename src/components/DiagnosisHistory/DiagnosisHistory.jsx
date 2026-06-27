import React from 'react';
import BloodPressureChart from './BloodPressureChart';
import VitalsCard from './VitalsCard';
import './DiagnosisHistory.css';

const DiagnosisHistory = ({ diagnosisHistory }) => {
  // If no history, show placeholder
  if (!diagnosisHistory || diagnosisHistory.length === 0) {
    return (
      <div className="card-panel diagnosis-history-panel">
        <h2 className="panel-title">Diagnosis History</h2>
        <p className="no-data">No diagnostic records available</p>
      </div>
    );
  }

  // Get the latest reading (usually the last entry in mock list)
  const latestVitals = diagnosisHistory[diagnosisHistory.length - 1];

  // SVG Icons for Vitals
  const respiratoryIcon = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 4C14.07 4 15.93 4.84 17.29 6.2L12 11.49L6.71 6.2C8.07 4.84 9.93 4 12 4ZM12 20C9.93 20 8.07 19.16 6.71 17.8L12 12.51L17.29 17.8C15.93 19.16 14.07 20 12 20Z" fill="#2E7E9E"/>
    </svg>
  );

  const temperatureIcon = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 13V5C15 3.34 13.66 2 12 2C10.34 2 9 3.34 9 5V13C6.73 14.72 6.27 17.88 7.99 20.15C9.71 22.42 12.87 22.88 15.14 21.16C16.89 19.84 17.56 17.53 16.83 15.54C16.48 14.59 15.82 13.78 15 13ZM12 4C12.55 4 13 4.45 13 5V8H11V5C11 4.45 11.45 4 12 4Z" fill="#E15A5A"/>
    </svg>
  );

  const heartRateIcon = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill="#C26EB4"/>
    </svg>
  );

  // Status mapping helper to define status types (normal, high, low)
  const getStatusType = (statusText) => {
    if (!statusText) return 'normal';
    const lower = statusText.toLowerCase();
    if (lower.includes('higher')) return 'high';
    if (lower.includes('lower')) return 'low';
    return 'normal';
  };

  return (
    <div className="card-panel diagnosis-history-panel">
      <h2 className="panel-title">Diagnosis History</h2>
      
      {/* 1. Blood Pressure Chart Section */}
      <BloodPressureChart history={diagnosisHistory} />

      {/* 2. Vitals Mini Cards Grid */}
      <div className="vitals-grid">
        <VitalsCard
          title="Respiratory Rate"
          value={latestVitals.respiratory_rate.value}
          unit="bpm"
          status={latestVitals.respiratory_rate.levels}
          icon={respiratoryIcon}
          bgColor="var(--color-accent-light-blue)"
          statusType={getStatusType(latestVitals.respiratory_rate.levels)}
        />
        <VitalsCard
          title="Temperature"
          value={latestVitals.temperature.value}
          unit="°F"
          status={latestVitals.temperature.levels}
          icon={temperatureIcon}
          bgColor="var(--color-accent-peach)"
          statusType={getStatusType(latestVitals.temperature.levels)}
        />
        <VitalsCard
          title="Heart Rate"
          value={latestVitals.heart_rate.value}
          unit="bpm"
          status={latestVitals.heart_rate.levels}
          icon={heartRateIcon}
          bgColor="var(--color-accent-pink)"
          statusType={getStatusType(latestVitals.heart_rate.levels)}
        />
      </div>
    </div>
  );
};

export default DiagnosisHistory;
