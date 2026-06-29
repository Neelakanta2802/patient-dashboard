import React from 'react';
import './DiagnosisList.css';

const DiagnosisList = ({ list }) => {
  return (
    <div className="card-panel diagnosis-list-panel">
      <h2 className="panel-title">Diagnostic List</h2>
      
      <div className="table-responsive">
        <table className="diagnosis-table">
          <thead>
            <tr>
              <th>Problem / Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {list && list.length > 0 ? (
              list.map((item, index) => (
                <tr key={index}>
                  <td className="problem-cell">{item.name}</td>
                  <td>{item.description}</td>
                  <td>
                    <span className={`status-pill status-${item.status.toLowerCase().replace(/ /g, '-')}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="no-data-cell">No diagnostic entries recorded</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosisList;
