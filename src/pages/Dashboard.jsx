import React, { useState } from 'react';
import { 
  LayoutDashboard, Search, Filter, AlertTriangle, AlertCircle, 
  CheckCircle2, Radio, Eye, Wind, MapPin, Info, ArrowUpRight, 
  Bell, BarChart3, Map, Grid, RefreshCw, X 
} from 'lucide-react';
import { 
  demoBins, demoNotifications, demoHistoryChart, demoSensorTelemetry 
} from '../data/dashboardData';
import StatusBadge from '../components/StatusBadge';
import { 
  FillLevelComparisonChart, WasteHistoryChart, StatusDistributionChart 
} from '../components/DemoCharts';
import Modal from '../components/Modal';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('fleet'); // fleet, charts, alerts, map
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBin, setSelectedBin] = useState(null);

  // Compute overview metrics
  const totalBins = demoBins.length;
  const normalBins = demoBins.filter(b => b.status === 'NORMAL').length;
  const warningBins = demoBins.filter(b => b.status === 'NEARLY_FULL').length;
  const criticalBins = demoBins.filter(b => b.status === 'CRITICAL').length;
  const offlineBins = demoBins.filter(b => b.status === 'OFFLINE').length;
  const gasAlerts = demoBins.filter(b => b.gasLevelPpm > 400).length;
  const blockageAlerts = demoBins.filter(b => b.blockage).length;

  // Filter bins
  const filteredBins = demoBins.filter(b => {
    const matchesFilter = statusFilter === 'ALL' || b.status === statusFilter;
    const matchesSearch = b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.zone.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="dashboard-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 24, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 16 }}>
            <span className="section-tag">Interactive Simulation</span>
            <h1 className="section-title">Smart Waste Monitoring Dashboard</h1>
            <p className="section-subtitle">
              Demonstration administrative interface for municipal waste logistics, fleet health inspection, and automated sensor threshold alerting.
            </p>
          </div>

          {/* Mandatory Demo Mode Banner */}
          <div className="demo-banner">
            <div className="demo-banner-text">
              <Info size={18} style={{ flexShrink: 0 }} />
              <span>
                <strong>DEMO MODE:</strong> Illustrative sample sensor readings. Not connected to live hardware. All values represent realistic simulation telemetry.
              </span>
            </div>
            <span className="badge badge-demo">Simulated Fleet</span>
          </div>
        </div>
      </section>

      {/* Overview Stat Cards Row (6 Cards) */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: 30 }}>
        <div className="container">
          <div className="dashboard-stat-row">
            <div className="stat-metric-card">
              <div className="stat-metric-val">{totalBins}</div>
              <div className="stat-metric-label">Total Bins</div>
            </div>
            <div className="stat-metric-card" style={{ borderBottom: '3px solid #4CAF50' }}>
              <div className="stat-metric-val" style={{ color: '#2E7D32' }}>{normalBins}</div>
              <div className="stat-metric-label">Normal Bins</div>
            </div>
            <div className="stat-metric-card" style={{ borderBottom: '3px solid #FFA000' }}>
              <div className="stat-metric-val" style={{ color: '#B78103' }}>{warningBins}</div>
              <div className="stat-metric-label">Nearly Full</div>
            </div>
            <div className="stat-metric-card" style={{ borderBottom: '3px solid #E53935' }}>
              <div className="stat-metric-val" style={{ color: '#C62828' }}>{criticalBins}</div>
              <div className="stat-metric-label">Critical Bins</div>
            </div>
            <div className="stat-metric-card" style={{ borderBottom: '3px solid #8E24AA' }}>
              <div className="stat-metric-val" style={{ color: '#6A1B9A' }}>{gasAlerts}</div>
              <div className="stat-metric-label">Gas Alerts</div>
            </div>
            <div className="stat-metric-card" style={{ borderBottom: '3px solid #FF7043' }}>
              <div className="stat-metric-val" style={{ color: '#D84315' }}>{blockageAlerts}</div>
              <div className="stat-metric-label">Blockage Alerts</div>
            </div>
          </div>

          {/* View Toggles & Search Toolbar */}
          <div className="card" style={{ padding: '16px 20px', marginBottom: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              {/* Tab Navigation */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className={`btn ${activeTab === 'fleet' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 16px', fontSize: '0.86rem' }}
                  onClick={() => setActiveTab('fleet')}
                >
                  <Grid size={15} /> Active Fleet Cards
                </button>
                <button
                  className={`btn ${activeTab === 'charts' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 16px', fontSize: '0.86rem' }}
                  onClick={() => setActiveTab('charts')}
                >
                  <BarChart3 size={15} /> Telemetry Charts
                </button>
                <button
                  className={`btn ${activeTab === 'alerts' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 16px', fontSize: '0.86rem' }}
                  onClick={() => setActiveTab('alerts')}
                >
                  <Bell size={15} /> System Notifications ({demoNotifications.length})
                </button>
                <button
                  className={`btn ${activeTab === 'map' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 16px', fontSize: '0.86rem' }}
                  onClick={() => setActiveTab('map')}
                >
                  <Map size={15} /> Sample Location Map
                </button>
              </div>

              {/* Search Bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ position: 'relative' }}>
                  <Search size={16} style={{ position: 'absolute', left: 12, top: 10, color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Search by Bin ID, Zone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      padding: '8px 14px 8px 34px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--border-medium)',
                      backgroundColor: 'var(--bg-surface-alt)',
                      fontSize: '0.86rem',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      style={{ position: 'absolute', right: 10, top: 9, color: 'var(--text-muted)' }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Status Filter Bar (visible in fleet tab) */}
            {activeTab === 'fleet' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Filter by Status:</span>
                {['ALL', 'NORMAL', 'NEARLY_FULL', 'CRITICAL', 'OFFLINE'].map((st) => (
                  <button
                    key={st}
                    className={`filter-btn ${statusFilter === st ? 'active' : ''}`}
                    style={{ padding: '4px 12px', fontSize: '0.78rem' }}
                    onClick={() => setStatusFilter(st)}
                  >
                    {st === 'ALL' ? 'All Bins' : st === 'NEARLY_FULL' ? 'Nearly Full' : st}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Tab Content */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {/* TAB 1: FLEET VIEW */}
          {activeTab === 'fleet' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: '1.25rem' }}>Active Monitored Bins ({filteredBins.length})</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Click any card to inspect detailed sensor telemetry
                </span>
              </div>

              {filteredBins.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <p style={{ color: 'var(--text-muted)' }}>No bins match the selected filter criteria.</p>
                  <button className="btn btn-secondary" style={{ marginTop: 12 }} onClick={() => { setStatusFilter('ALL'); setSearchQuery(''); }}>
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="bin-grid">
                  {filteredBins.map((bin) => (
                    <div
                      key={bin.id}
                      className="bin-card"
                      onClick={() => setSelectedBin(bin)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="bin-card-header">
                        <div>
                          <div className="bin-card-id">{bin.id}</div>
                          <div className="bin-card-loc">{bin.name}</div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{bin.zone}</div>
                        </div>
                        <StatusBadge status={bin.status} />
                      </div>

                      {/* Fill Level Meter */}
                      <div>
                        <div className="bin-fill-metric">
                          <span className="bin-fill-number">
                            {bin.status === 'OFFLINE' ? '--' : `${bin.fillLevel}%`}
                          </span>
                          <span className="bin-fill-dist">
                            {bin.status === 'OFFLINE' ? 'Offline' : `${bin.distanceCm} cm distance`}
                          </span>
                        </div>
                        <div className="progress-container">
                          <div
                            className={`progress-bar ${
                              bin.status === 'CRITICAL' ? 'progress-critical' :
                              bin.status === 'NEARLY_FULL' ? 'progress-warning' : 'progress-normal'
                            }`}
                            style={{ width: `${bin.status === 'OFFLINE' ? 0 : bin.fillLevel}%` }}
                          />
                        </div>
                      </div>

                      {/* Telemetry Snapshot Grid */}
                      <div className="bin-telemetry-grid">
                        <div className="telemetry-cell">
                          <span className="cell-label">Methane Gas:</span>
                          <span className="cell-val">
                            {bin.status === 'OFFLINE' ? 'N/A' : `${bin.gasLevelPpm} ppm (${bin.gasStatus})`}
                          </span>
                        </div>
                        <div className="telemetry-cell">
                          <span className="cell-label">Chute Throat:</span>
                          <span className="cell-val" style={{ color: bin.blockage ? '#C62828' : '#2E7D32' }}>
                            {bin.blockage ? 'BLOCKED' : 'CLEAR'}
                          </span>
                        </div>
                        <div className="telemetry-cell">
                          <span className="cell-label">Battery Backup:</span>
                          <span className="cell-val">{bin.batteryLevel > 0 ? `${bin.batteryLevel}%` : '0%'}</span>
                        </div>
                        <div className="telemetry-cell">
                          <span className="cell-label">Last Updated:</span>
                          <span className="cell-val">{bin.lastUpdated}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--sage-dark)', fontWeight: 600 }}>
                        <span>Inspect Telemetry Details</span>
                        <ArrowUpRight size={14} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CHARTS VIEW */}
          {activeTab === 'charts' && (
            <div>
              <div className="grid-2" style={{ marginBottom: 28 }}>
                <FillLevelComparisonChart bins={demoBins} />
                <StatusDistributionChart counts={{ total: totalBins, normal: normalBins, warning: warningBins, critical: criticalBins, offline: offlineBins }} />
              </div>

              <div className="grid-2">
                <WasteHistoryChart data={demoHistoryChart} />

                {/* Sensor Monitoring Health Card */}
                <div className="chart-card card">
                  <div className="chart-header">
                    <div>
                      <h4 className="chart-title">Sensor Calibration Telemetry</h4>
                      <p className="chart-subtitle">Diagnostic status across active prototype sensors</p>
                    </div>
                    <span className="badge badge-demo">Demo</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ padding: 12, backgroundColor: 'var(--bg-surface-alt)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <strong style={{ fontSize: '0.88rem' }}>{demoSensorTelemetry.ultrasonic.name}</strong>
                        <span className="badge badge-normal" style={{ fontSize: '0.72rem' }}>{demoSensorTelemetry.ultrasonic.status}</span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Reading: <strong>{demoSensorTelemetry.ultrasonic.reading}</strong> ({demoSensorTelemetry.ultrasonic.sampleRate})
                      </div>
                    </div>

                    <div style={{ padding: 12, backgroundColor: 'var(--bg-surface-alt)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <strong style={{ fontSize: '0.88rem' }}>{demoSensorTelemetry.ir.name}</strong>
                        <span className="badge badge-normal" style={{ fontSize: '0.72rem' }}>{demoSensorTelemetry.ir.status}</span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Reading: <strong>{demoSensorTelemetry.ir.reading}</strong> (Debounce: {demoSensorTelemetry.ir.debounce})
                      </div>
                    </div>

                    <div style={{ padding: 12, backgroundColor: 'var(--bg-surface-alt)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <strong style={{ fontSize: '0.88rem' }}>{demoSensorTelemetry.mq4.name}</strong>
                        <span className="badge badge-normal" style={{ fontSize: '0.72rem' }}>{demoSensorTelemetry.mq4.status}</span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Reading: <strong>{demoSensorTelemetry.mq4.reading}</strong> (Safe Limit: {demoSensorTelemetry.mq4.threshold})
                      </div>
                    </div>

                    <div style={{ padding: 12, backgroundColor: 'var(--bg-surface-alt)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <strong style={{ fontSize: '0.88rem' }}>{demoSensorTelemetry.gps.name}</strong>
                        <span className="badge badge-normal" style={{ fontSize: '0.72rem' }}>{demoSensorTelemetry.gps.fixStatus}</span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Coordinates: <strong>{demoSensorTelemetry.gps.coordinates}</strong> ({demoSensorTelemetry.gps.satellites})
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ALERTS VIEW */}
          {activeTab === 'alerts' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>System Notifications & Threshold Events</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    Automated push alerts matching the actual application interface screenshots.
                  </p>
                </div>
                <span className="badge badge-demo">Simulated Event Stream</span>
              </div>

              <div className="notification-feed">
                {demoNotifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`notification-item ${
                      notif.type === 'CRITICAL' ? 'notif-critical' :
                      notif.type === 'WARNING' ? 'notif-warning' :
                      notif.type === 'BLOCKAGE' ? 'notif-blockage' : 'notif-gas'
                    }`}
                  >
                    <div style={{
                      color: notif.type === 'CRITICAL' ? '#C62828' :
                             notif.type === 'WARNING' ? '#B78103' :
                             notif.type === 'BLOCKAGE' ? '#D84315' : '#6A1B9A',
                      marginTop: 2
                    }}>
                      {notif.type === 'CRITICAL' ? <AlertCircle size={22} /> : <AlertTriangle size={22} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <strong style={{ fontSize: '0.98rem', color: 'var(--text-primary)' }}>{notif.title}</strong>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{notif.timestamp} • {notif.binId}</span>
                      </div>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{notif.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SAMPLE MAP VIEW */}
          {activeTab === 'map' && (
            <div className="card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>Sample Community Fleet Geographic Map</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    Illustrative spatial plot of bins using NEO-6M GPS coordinates across campus / community zone.
                  </p>
                </div>
                <span className="badge badge-demo">Illustrative Map Coordinates</span>
              </div>

              {/* Styled Mock Map Container */}
              <div style={{
                position: 'relative',
                height: '420px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: '#EDF3EC',
                border: '1.5px solid var(--border-medium)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {/* Visual road/park accents */}
                <div style={{ position: 'absolute', inset: 0, opacity: 0.15, background: 'radial-gradient(circle at 50% 50%, #4F7965 20%, transparent 20%), radial-gradient(circle at 20% 30%, #4F7965 15%, transparent 15%)' }} />
                
                {/* Mock Roads */}
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '8px', backgroundColor: '#FFFFFF', transform: 'rotate(-10deg)' }} />
                <div style={{ position: 'absolute', left: '45%', top: 0, bottom: 0, width: '8px', backgroundColor: '#FFFFFF', transform: 'rotate(15deg)' }} />

                {/* Bins Placed on Map */}
                {demoBins.map((bin, idx) => {
                  const offsets = [
                    { top: '35%', left: '38%' },
                    { top: '22%', left: '68%' },
                    { top: '65%', left: '42%' },
                    { top: '48%', left: '80%' },
                    { top: '75%', left: '25%' },
                    { top: '15%', left: '20%' }
                  ];
                  const pos = offsets[idx] || { top: '50%', left: '50%' };
                  
                  let pinBg = '#4CAF50';
                  if (bin.status === 'NEARLY_FULL') pinBg = '#FFA000';
                  if (bin.status === 'CRITICAL') pinBg = '#E53935';
                  if (bin.status === 'OFFLINE') pinBg = '#90A4AE';

                  return (
                    <div
                      key={bin.id}
                      onClick={() => setSelectedBin(bin)}
                      style={{
                        position: 'absolute',
                        top: pos.top,
                        left: pos.left,
                        cursor: 'pointer',
                        transform: 'translate(-50%, -50%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        zIndex: 10
                      }}
                    >
                      <div style={{
                        padding: '4px 8px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: '#FFFFFF',
                        border: `2px solid ${pinBg}`,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4
                      }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: pinBg }}></span>
                        {bin.id} ({bin.fillLevel}%)
                      </div>
                      <div style={{
                        width: 0,
                        height: 0,
                        borderLeft: '5px solid transparent',
                        borderRight: '5px solid transparent',
                        borderTop: `6px solid ${pinBg}`
                      }} />
                    </div>
                  );
                })}

                <div style={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)'
                }}>
                  Showing 6 illustrative bin deployment coordinates across campus.
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bin Telemetry Detail Modal */}
      {selectedBin && (
        <Modal isOpen={!!selectedBin} onClose={() => setSelectedBin(null)}>
          <div style={{ padding: '8px 4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <span className="badge badge-demo" style={{ marginBottom: 6 }}>Telemetry Details</span>
                <h3 style={{ fontSize: '1.4rem' }}>{selectedBin.id} — {selectedBin.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{selectedBin.address} ({selectedBin.zone})</p>
              </div>
              <StatusBadge status={selectedBin.status} size="lg" />
            </div>

            <div className="grid-2" style={{ gap: 16, marginBottom: 20 }}>
              <div style={{ padding: 16, backgroundColor: 'var(--bg-surface-alt)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Ultrasonic Headroom</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0' }}>
                  {selectedBin.distanceCm} cm
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Total Capacity: <strong>{selectedBin.fillLevel}%</strong> (Bin Height: {selectedBin.binHeightCm} cm)
                </div>
                <div className="progress-container" style={{ marginTop: 8 }}>
                  <div
                    className={`progress-bar ${
                      selectedBin.status === 'CRITICAL' ? 'progress-critical' :
                      selectedBin.status === 'NEARLY_FULL' ? 'progress-warning' : 'progress-normal'
                    }`}
                    style={{ width: `${selectedBin.fillLevel}%` }}
                  />
                </div>
              </div>

              <div style={{ padding: 16, backgroundColor: 'var(--bg-surface-alt)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Methane Gas Sensing</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: selectedBin.gasLevelPpm > 400 ? '#C62828' : '#2E7D32', margin: '4px 0' }}>
                  {selectedBin.gasLevelPpm} ppm
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Status: <strong>{selectedBin.gasStatus}</strong> (Threshold: 500 ppm)
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
              <div style={{ padding: 12, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>IR Chute Sensor</div>
                <div style={{ fontWeight: 700, color: selectedBin.blockage ? '#C62828' : '#2E7D32', fontSize: '0.92rem' }}>
                  {selectedBin.blockageStatus}
                </div>
              </div>
              <div style={{ padding: 12, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>GPS Position</div>
                <div style={{ fontWeight: 700, fontSize: '0.82rem', fontFamily: 'monospace' }}>
                  {selectedBin.coordinates.lat.toFixed(4)}°N, {selectedBin.coordinates.lng.toFixed(4)}°E
                </div>
              </div>
              <div style={{ padding: 12, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Ambient Temp</div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                  {selectedBin.temperatureC}°C
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="btn btn-secondary" onClick={() => setSelectedBin(null)}>
                Close Telemetry Window
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
