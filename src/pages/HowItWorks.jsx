import React, { useState } from 'react';
import { 
  Radio, Eye, Wind, MapPin, Cpu, Wifi, Monitor, 
  Calculator, ArrowRight, CheckCircle2, AlertCircle, Info 
} from 'lucide-react';
import SensorsSvgDiagram from '../components/SensorsSvgDiagram';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  // Interactive Calculator State
  const [binHeight, setBinHeight] = useState(70); // cm
  const [measuredDistance, setMeasuredDistance] = useState(24); // cm

  // Mathematical formula: Fill Level (%) = ((Bin Height - Measured Distance) / Bin Height) * 100
  // Constrained between 0% and 100%
  const rawPercentage = ((binHeight - measuredDistance) / binHeight) * 100;
  const fillPercentage = Math.max(0, Math.min(100, Math.round(rawPercentage)));

  const getStatus = (pct) => {
    if (pct >= 90) return { label: 'CRITICAL', color: '#E53935', text: 'Critical Capacity - Dispatch Immediate Collection' };
    if (pct >= 80) return { label: 'NEARLY FULL', color: '#FFA000', text: 'Nearly Full - Flagged for Routine Route' };
    return { label: 'NORMAL', color: '#4CAF50', text: 'Normal - Headroom Adequate' };
  };

  const statusInfo = getStatus(fillPercentage);

  return (
    <div className="how-it-works-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 20 }}>
            <span className="section-tag">System Architecture</span>
            <h1 className="section-title">How Our Project Works</h1>
            <p className="section-subtitle">
              The four-stage telemetry pipeline: from physical sensor data collection and ESP32 edge processing to Wi-Fi transmission and web dashboard visualization.
            </p>
          </div>
        </div>
      </section>

      {/* Intended Architecture & Frontend-Only Clarification Notice */}
      <section className="section" style={{ paddingTop: 10, paddingBottom: 40 }}>
        <div className="container">
          <div className="demo-banner" style={{ backgroundColor: '#FAF6EE', borderColor: '#EBD8B8' }}>
            <div className="demo-banner-text" style={{ color: '#7E5B1D' }}>
              <Info size={18} style={{ flexShrink: 0 }} />
              <span>
                <strong>Architectural Note:</strong> The telemetry pipeline described below reflects the physical system's intended operational architecture. This website is a frontend-only design thinking showcase and is not tethered to live ESP32 hardware.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Architecture Diagram Component */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SensorsSvgDiagram />
        </div>
      </section>

      {/* Step-by-Step Deep Dive */}
      <section className="section" style={{ backgroundColor: '#F8FAF7' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">The Four Stages</span>
            <h2 className="section-title">Step-by-Step Hardware Workflow</h2>
            <p className="section-subtitle">
              How environmental variables are captured at the edge and synthesized into actionable civic decisions.
            </p>
          </div>

          <div className="grid-2">
            {/* Step 1 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span className="timeline-node" style={{ width: 44, height: 44, fontSize: '1rem' }}>01</span>
                <div>
                  <span className="timeline-phase-label">STEP 1</span>
                  <h3 style={{ fontSize: '1.25rem' }}>Multi-Sensor Data Collection</h3>
                </div>
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                Specialized sensors installed across the bin capture four distinct physical conditions:
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Radio size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Ultrasonic Sensor (HC-SR04):</strong> Emits 40 kHz pulses to measure time-of-flight down to accumulated waste, computing remaining headspace.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Eye size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>IR Proximity Sensor (HW-201):</strong> Emits infrared light across bin chute to detect trash blockages before they cause overflows.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Wind size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>MQ-4 Gas Sensor:</strong> Measures methane concentration (ppm) to alert against toxic organic decay and odor buildup.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <MapPin size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>GPS Module (NEO-6M):</strong> Acquires orbital satellite coordinates to map physical bin position.</div>
                </li>
              </ul>
            </div>

            {/* Step 2 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span className="timeline-node" style={{ width: 44, height: 44, fontSize: '1rem' }}>02</span>
                <div>
                  <span className="timeline-phase-label">STEP 2</span>
                  <h3 style={{ fontSize: '1.25rem' }}>ESP32 Edge Processing</h3>
                </div>
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                The onboard ESP32 dual-core microprocessor serves as the edge computation unit:
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <CheckCircle2 size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Sampling & Averaging:</strong> Runs periodic sampling loops every 10 seconds, filtering transient noise or trash bounce.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <CheckCircle2 size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Fill Formula Execution:</strong> Evaluates height mathematics to compute percentage fill and trigger LED state changes.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <CheckCircle2 size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Threshold Evaluation:</strong> Instantly fires local alerts if MQ-4 exceeds 500 ppm or IR detects persistent blockage.</div>
                </li>
              </ul>
            </div>

            {/* Step 3 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span className="timeline-node" style={{ width: 44, height: 44, fontSize: '1rem' }}>03</span>
                <div>
                  <span className="timeline-phase-label">STEP 3</span>
                  <h3 style={{ fontSize: '1.25rem' }}>Wireless Wi-Fi Communication</h3>
                </div>
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                Leveraging the ESP32’s built-in 2.4 GHz 802.11 b/g/n Wi-Fi stack:
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Wifi size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Payload Serialization:</strong> Formats sensor readings into lightweight JSON payloads containing bin ID, fill %, gas ppm, status flags, and GPS fix.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Wifi size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Low Power Telemetry:</strong> Uses lightweight HTTP/MQTT transmission protocols before entering power-saving sleep intervals.</div>
                </li>
              </ul>
            </div>

            {/* Step 4 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span className="timeline-node" style={{ width: 44, height: 44, fontSize: '1rem' }}>04</span>
                <div>
                  <span className="timeline-phase-label">STEP 4</span>
                  <h3 style={{ fontSize: '1.25rem' }}>Data Visualization Dashboard</h3>
                </div>
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                Translating raw sensory packets into actionable operational views:
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Monitor size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Fleet Status Monitoring:</strong> Visual progress bars, color-coded urgency states (Normal, Nearly Full, Critical), and blockage alerts.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Monitor size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div><strong>Proactive Dispatch:</strong> Alerts sanitation teams to prioritize containers reaching critical thresholds before overflow happens.</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fill-Level Formula & Interactive Calculator */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Algorithm & Mathematics</span>
            <h2 className="section-title">The Fill-Level Calculation Formula</h2>
            <p className="section-subtitle">
              How acoustic distance measurements are converted into fill volume percentages.
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: 'center' }}>
            {/* Mathematical Formula Card */}
            <div className="card">
              <h3 style={{ fontSize: '1.25rem', marginBottom: 14 }}>Mathematical Formulation</h3>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 18 }}>
                The ultrasonic sensor mounted at the underside of the bin lid measures the distance to the nearest waste surface below. As waste accumulates, the measured distance decreases.
              </p>

              <div style={{
                backgroundColor: 'var(--sage-wash)',
                padding: '20px 24px',
                borderRadius: 'var(--radius-md)',
                border: '1.5px solid var(--border-medium)',
                textAlign: 'center',
                marginBottom: 20
              }}>
                <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', color: 'var(--sage-dark)', fontWeight: 700, marginBottom: 6 }}>
                  Standardized Height Formula:
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'monospace' }}>
                  Fill Level (%) = ((H<sub>bin</sub> - D<sub>measured</sub>) / H<sub>bin</sub>) × 100
                </div>
              </div>

              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div>• <strong>H<sub>bin</sub> (Bin Height):</strong> Total usable vertical height of the container in centimeters.</div>
                <div>• <strong>D<sub>measured</sub> (Measured Distance):</strong> Ultrasonic time-of-flight distance reading to waste.</div>
                <div>• <strong>Boundary Constraint:</strong> Result is mathematically constrained to <code>[0%, 100%]</code> to eliminate negative values or erroneous sensor spikes.</div>
              </div>
            </div>

            {/* Interactive Calculator Tool */}
            <div className="card" style={{ background: '#FFFFFF', border: '1.5px solid var(--border-medium)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div className="highlight-icon-box" style={{ width: 36, height: 36 }}>
                  <Calculator size={18} />
                </div>
                <h3 style={{ fontSize: '1.2rem' }}>Interactive Fill Calculator</h3>
              </div>

              <div style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 600, marginBottom: 6 }}>
                  <span>Total Bin Height (H<sub>bin</sub>):</span>
                  <span style={{ color: 'var(--sage-dark)' }}>{binHeight} cm</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="120"
                  value={binHeight}
                  onChange={(e) => setBinHeight(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--sage-primary)' }}
                />
              </div>

              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 600, marginBottom: 6 }}>
                  <span>Measured Headroom Distance (D<sub>measured</sub>):</span>
                  <span style={{ color: 'var(--sage-dark)' }}>{measuredDistance} cm</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={binHeight}
                  value={measuredDistance}
                  onChange={(e) => setMeasuredDistance(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--sage-primary)' }}
                />
              </div>

              {/* Calculated Result Display */}
              <div style={{
                padding: '18px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface-alt)',
                border: '1px solid var(--border-subtle)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Calculated Fill Percentage:
                </div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: statusInfo.color, lineHeight: 1.1, margin: '6px 0' }}>
                  {fillPercentage}%
                </div>
                <div className="progress-container" style={{ margin: '12px auto', maxWidth: '300px' }}>
                  <div
                    className="progress-bar"
                    style={{
                      width: `${fillPercentage}%`,
                      backgroundColor: statusInfo.color
                    }}
                  />
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: statusInfo.color }}>
                  STATUS: {statusInfo.label}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  {statusInfo.text}
                </div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/dashboard" className="btn btn-primary">
              View Active Fleet on Interactive Dashboard <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
