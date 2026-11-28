import React from 'react';

// Bin Fill-Level Comparison Bar Chart
export function FillLevelComparisonChart({ bins }) {
  const maxFill = 100;

  return (
    <div className="chart-card card">
      <div className="chart-header">
        <div>
          <h4 className="chart-title">Bin Fill-Level Comparison</h4>
          <p className="chart-subtitle">Real-time percentage capacity across active fleet</p>
        </div>
        <span className="badge badge-demo">Demo Data</span>
      </div>

      <div className="bar-chart-container">
        {bins.map((bin) => {
          let barColor = '#4CAF50';
          if (bin.status === 'NEARLY_FULL') barColor = '#FFA000';
          if (bin.status === 'CRITICAL') barColor = '#E53935';
          if (bin.status === 'OFFLINE') barColor = '#B0BEC5';

          return (
            <div key={bin.id} className="bar-row">
              <div className="bar-label-group">
                <span className="bar-bin-id">{bin.id}</span>
                <span className="bar-bin-name">{bin.name.split(' ')[0]}</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${bin.status === 'OFFLINE' ? 0 : bin.fillLevel}%`,
                    backgroundColor: barColor
                  }}
                />
              </div>
              <div className="bar-value">
                {bin.status === 'OFFLINE' ? 'N/A' : `${bin.fillLevel}%`}
              </div>
            </div>
          );
        })}
      </div>
      <div className="chart-footer-legend">
        <span className="legend-item"><span className="legend-dot normal"></span> Normal (&lt;80%)</span>
        <span className="legend-item"><span className="legend-dot warning"></span> Nearly Full (80-89%)</span>
        <span className="legend-item"><span className="legend-dot critical"></span> Critical (≥90%)</span>
        <span className="legend-item"><span className="legend-dot offline"></span> Offline</span>
      </div>
    </div>
  );
}

// Waste History Trend Area/Line SVG Chart
export function WasteHistoryChart({ data }) {
  const height = 180;
  const width = 450;
  const padding = 28;

  // Generate SVG path points
  const points = data.map((d, index) => {
    const x = padding + (index * (width - 2 * padding)) / (data.length - 1);
    const y = height - padding - (d.bin2 / 100) * (height - 2 * padding);
    return `${x},${y}`;
  });

  const polylinePoints = points.join(' ');
  const areaPoints = `${padding},${height - padding} ${polylinePoints} ${width - padding},${height - padding}`;

  return (
    <div className="chart-card card">
      <div className="chart-header">
        <div>
          <h4 className="chart-title">Accumulation Trend Over Time</h4>
          <p className="chart-subtitle">Sample hourly progression for high-traffic bin (BIN_002)</p>
        </div>
        <span className="badge badge-demo">Demo Data</span>
      </div>

      <div className="svg-chart-wrapper">
        <svg viewBox={`0 0 ${width} ${height}`} className="line-chart-svg">
          <defs>
            <linearGradient id="sageGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#81C784" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#81C784" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((val) => {
            const y = height - padding - (val / 100) * (height - 2 * padding);
            return (
              <g key={val}>
                <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#E2ECE6" strokeDasharray="3 3" />
                <text x={padding - 6} y={y + 3} fontSize="9" fill="#7E9289" textAnchor="end">{val}%</text>
              </g>
            );
          })}

          {/* Gradient area */}
          <polygon points={areaPoints} fill="url(#sageGradient)" />

          {/* Line */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="#4F7965"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points */}
          {data.map((d, index) => {
            const x = padding + (index * (width - 2 * padding)) / (data.length - 1);
            const y = height - padding - (d.bin2 / 100) * (height - 2 * padding);
            return (
              <g key={index}>
                <circle cx={x} cy={y} r="4" fill="#FFFFFF" stroke="#4F7965" strokeWidth="2.5" />
                <text x={x} y={height - 8} fontSize="9" fill="#7E9289" textAnchor="middle">{d.time.split(' ')[0]}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="chart-footer-note">
        Peak accumulation observed around 2:00 PM - 3:00 PM during lunchtime activity.
      </div>
    </div>
  );
}

// Bin Status Distribution Donut Card
export function StatusDistributionChart({ counts }) {
  const total = counts.total || 6;
  const normalPct = ((counts.normal / total) * 100).toFixed(0);
  const warningPct = ((counts.warning / total) * 100).toFixed(0);
  const criticalPct = ((counts.critical / total) * 100).toFixed(0);

  return (
    <div className="chart-card card">
      <div className="chart-header">
        <div>
          <h4 className="chart-title">Fleet Health Distribution</h4>
          <p className="chart-subtitle">Aggregated status breakdown</p>
        </div>
        <span className="badge badge-demo">Demo Data</span>
      </div>

      <div className="distribution-bars">
        <div className="dist-row">
          <div className="dist-info">
            <span className="dist-label"><span className="legend-dot normal"></span> Normal Operation</span>
            <span className="dist-count">{counts.normal} bins ({normalPct}%)</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar progress-normal" style={{ width: `${normalPct}%` }}></div>
          </div>
        </div>

        <div className="dist-row">
          <div className="dist-info">
            <span className="dist-label"><span className="legend-dot warning"></span> Nearly Full (Action Soon)</span>
            <span className="dist-count">{counts.warning} bin ({warningPct}%)</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar progress-warning" style={{ width: `${warningPct}%` }}></div>
          </div>
        </div>

        <div className="dist-row">
          <div className="dist-info">
            <span className="dist-label"><span className="legend-dot critical"></span> Critical (Dispatch Required)</span>
            <span className="dist-count">{counts.critical} bin ({criticalPct}%)</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar progress-critical" style={{ width: `${criticalPct}%` }}></div>
          </div>
        </div>

        <div className="dist-row">
          <div className="dist-info">
            <span className="dist-label"><span className="legend-dot offline"></span> Maintenance / Offline</span>
            <span className="dist-count">{counts.offline} bin</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: '16%', backgroundColor: '#B0BEC5' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
