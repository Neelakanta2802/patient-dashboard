import React from 'react';
import './LabResults.css';

const LabResults = ({ results }) => {
  return (
    <div className="card-panel lab-results-panel">
      <h2 className="panel-title-lab">Lab Results</h2>
      
      <div className="lab-results-scroll">
        {results && results.length > 0 ? (
          results.map((result, index) => (
            <div key={index} className="lab-result-item">
              <span className="result-name">{result}</span>
              <button 
                className="download-btn" 
                aria-label={`Download ${result}`}
                onClick={() => alert(`Initiating download for: ${result}`)}
              >
                {/* Download Icon */}
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 11V14C15 14.5523 14.5523 15 14 15H4C3.44772 15 3 14.5523 3 14V11" stroke="#07263E" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M9 3V11M9 11L12 8M9 11L6 8" stroke="#07263E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))
        ) : (
          <p className="no-data">No lab results available</p>
        )}
      </div>
    </div>
  );
};

export default LabResults;
