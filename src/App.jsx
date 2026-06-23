import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import PatientList from './components/Sidebar/PatientList';
import PatientProfile from './components/PatientProfile/PatientProfile';
import DiagnosisHistory from './components/DiagnosisHistory/DiagnosisHistory';
import DiagnosisList from './components/DiagnosisList/DiagnosisList';
import LabResults from './components/LabResults/LabResults';
import { fetchPatientsData } from './services/api';

function App() {
  const [patients, setPatients] = useState([]);
  const [activePatient, setActivePatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPatients = async () => {
      try {
        setLoading(true);
        const data = await fetchPatientsData();
        setPatients(data);
        
        // Find Jessica Taylor specifically to display her information initially
        const jessica = data.find(p => p.name === 'Jessica Taylor');
        if (jessica) {
          setActivePatient(jessica);
        } else if (data.length > 0) {
          setActivePatient(data[0]);
        }
      } catch (err) {
        console.error('Error loading patient data:', err);
        setError('Failed to load patient records.');
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, []);

  const handleSelectPatient = (patient) => {
    setActivePatient(patient);
  };

  return (
    <div className="app-container">
      {/* Top Navigation Bar */}
      <Header />

      {loading ? (
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Loading patient records...</p>
        </div>
      ) : error ? (
        <div className="error-screen">
          <p className="error-message">{error}</p>
        </div>
      ) : (
        <main className="dashboard-container">
          {/* Left Column: Sidebar Patient List */}
          <section className="sidebar-column" aria-label="Patient list selection">
            <PatientList 
              patients={patients} 
              activePatientName={activePatient?.name} 
              onSelectPatient={handleSelectPatient} 
            />
          </section>

          {/* Middle Column: Detailed Medical Readings */}
          <section className="main-column" aria-label="Medical diagnosis content">
            <DiagnosisHistory diagnosisHistory={activePatient?.diagnosis_history} />
            <DiagnosisList list={activePatient?.diagnostic_list} />
          </section>

          {/* Right Column: Profile details & Lab reports */}
          <section className="profile-column" aria-label="Patient bio and reports">
            <PatientProfile patient={activePatient} />
            <LabResults results={activePatient?.lab_results} />
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
