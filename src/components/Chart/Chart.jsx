import React from 'react';
import './Chart.css';

const Chart = ({ data, dateRange }) => {
  const maxValue = Math.max(...data.map(item => item.value));
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-total">{total.toLocaleString()} ₽</h3>
        <p className="chart-subtitle">{dateRange}</p>
      </div>

      <div className="chart">
        {data.map((item, index) => (
          <div key={index} className="chart-bar-wrapper">
            <div className="chart-value">{item.value.toLocaleString()} ₽</div>
            <div 
              className="chart-bar" 
              style={{ 
                height: item.value > 0 ? `${(item.value / maxValue) * 280}px` : '40px',
                background: item.color 
              }}
            />
            <div className="chart-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chart;