import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const BloodPressureChart = ({ history }) => {
  // Take last 6 months in chronological order
  const chartDataPoints = history ? [...history].slice(-6) : [];

  const labels = chartDataPoints.map(dp => `${dp.month.substring(0, 3)}, ${dp.year}`);
  const systolicData = chartDataPoints.map(dp => dp.blood_pressure.systolic.value);
  const diastolicData = chartDataPoints.map(dp => dp.blood_pressure.diastolic.value);

  // Compute averages for display
  const averageSystolic = systolicData.length > 0 
    ? Math.round(systolicData.reduce((a, b) => a + b, 0) / systolicData.length)
    : 0;

  const averageDiastolic = diastolicData.length > 0
    ? Math.round(diastolicData.reduce((a, b) => a + b, 0) / diastolicData.length)
    : 0;

  // Get current status from the latest record
  const latestRecord = chartDataPoints[chartDataPoints.length - 1];
  const latestSystolicStatus = latestRecord?.blood_pressure?.systolic?.levels || 'Normal';
  const latestDiastolicStatus = latestRecord?.blood_pressure?.diastolic?.levels || 'Normal';

  // Chart JS Data Configuration
  const data = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#C26EB4',
        backgroundColor: '#C26EB4',
        pointBorderColor: '#FFFFFF',
        pointBackgroundColor: '#C26EB4',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#7E6CAB',
        backgroundColor: '#7E6CAB',
        pointBorderColor: '#FFFFFF',
        pointBackgroundColor: '#7E6CAB',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
      }
    ]
  };

  // Chart JS Options Configuration
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Custom legend rendered in HTML
      },
      tooltip: {
        backgroundColor: '#07263E',
        titleFont: { family: 'Outfit', size: 12, weight: 'bold' },
        bodyFont: { family: 'Outfit', size: 12 },
        padding: 10,
        cornerRadius: 6,
        displayColors: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false, // Hide vertical lines
        },
        ticks: {
          font: {
            family: 'Outfit',
            size: 12,
            weight: '400'
          },
          color: '#707070'
        }
      },
      y: {
        min: 60,
        max: 180,
        ticks: {
          stepSize: 20,
          font: {
            family: 'Outfit',
            size: 12,
            weight: '400'
          },
          color: '#707070'
        },
        grid: {
          color: '#E3E4E6',
          drawTicks: false,
        }
      }
    }
  };

  return (
    <div className="blood-pressure-chart-container">
      <div className="chart-left">
        <div className="chart-header-row">
          <h3 className="chart-title">Blood Pressure</h3>
          <div className="chart-timeframe-selector">
            <span>Last 6 months</span>
            <svg width="11" height="6" viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5.5 5L10 1" stroke="#07263E" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
        <div className="canvas-wrapper">
          <Line data={data} options={options} />
        </div>
      </div>

      <div className="chart-right-metrics">
        {/* Systolic Metric Column */}
        <div className="metric-column">
          <div className="metric-legend-header">
            <span className="legend-dot systolic-dot"></span>
            <span className="legend-title">Systolic</span>
          </div>
          <div className="metric-value">{latestRecord?.blood_pressure?.systolic?.value || averageSystolic}</div>
          <div className="metric-status">
            {latestSystolicStatus.includes('Higher') && (
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '6px' }}>
                <path d="M5 0L10 6H0L5 0Z" fill="#E15A5A"/>
              </svg>
            )}
            <span className="status-text">{latestSystolicStatus}</span>
          </div>
        </div>

        <div className="chart-divider-horizontal"></div>

        {/* Diastolic Metric Column */}
        <div className="metric-column">
          <div className="metric-legend-header">
            <span className="legend-dot diastolic-dot"></span>
            <span className="legend-title">Diastolic</span>
          </div>
          <div className="metric-value">{latestRecord?.blood_pressure?.diastolic?.value || averageDiastolic}</div>
          <div className="metric-status">
            {latestDiastolicStatus.includes('Lower') && (
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '6px', transform: 'rotate(180deg)' }}>
                <path d="M5 0L10 6H0L5 0Z" fill="#64C2E9"/>
              </svg>
            )}
            <span className="status-text">{latestDiastolicStatus}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;
