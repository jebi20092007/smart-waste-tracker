import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Radio, Wind, MapPin, AlertTriangle, CheckCircle2, 
  Cpu, LayoutDashboard, Sparkles, Layers, ShieldCheck, Activity, Eye
} from 'lucide-react';
import { demoBins } from '../data/dashboardData';
import { FillLevelComparisonChart } from '../components/DemoCharts';
import StatusBadge from '../components/StatusBadge';

export default function Home() {
  const sampleBins = demoBins.slice(0, 3);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="section section-hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-tagline">
              <Sparkles size={15} />
              <span>INNOVATORS CREW • Design Thinking Project</span>
            </div>

            <h1 className="hero-heading">
              SMART COMMUNITY WASTE TRACKER
            </h1>

            <p className="hero-subheading">
              "Building cleaner communities through intelligent waste monitoring and IoT-powered solutions."
            </p>

            <div className="hero-buttons">
              <Link to="/about" className="btn btn-primary">
                Explore Our Project <ArrowRight size={16} />
              </Link>
              <Link to="/journey" className="btn btn-secondary">
                Discover Our Innovation
              </Link>
              <Link to="/dashboard" className="btn btn-outline">
                <LayoutDashboard size={16} /> View Dashboard
              </Link>
            </div>

            <div className="hero-meta-row">
              <div className="hero-meta-item">
                <span className="meta-label">Team</span>
                <span className="meta-val">INNOVATORS CREW</span>
              </div>
              <div className="hero-meta-item">
                <span className="meta-label">Framework</span>
                <span className="meta-val">5-Stage Design Thinking</span>
              </div>
              <div className="hero-meta-item">
                <span className="meta-label">Core Microcontroller</span>
                <span className="meta-val">ESP32 Dual-Core IoT</span>
              </div>
            </div>
          </div>

          {/* Actual Hardware Prototype Hero Photograph */}
          <div className="hero-image-wrapper">
            <div className="hero-image-card">
              <img
                src="/images/esp32-breadboard.jpg"
                alt="Actual ESP32 Hardware Prototype on Breadboard with Sensor Wiring by INNOVATORS CREW"
                className="hero-main-img"
              />
              <div className="hero-floating-badge">
                <div className="floating-icon-box">
                  <Cpu size={20} />
                </div>
                <div>
                  <div className="floating-title">Actual Hardware Prototype</div>
                  <div className="floating-subtitle">ESP32 IoT Core with Multi-Sensor Interconnects</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Project Highlights (4 Attractive Cards) */}
      <section className="section" style={{ backgroundColor: '#F8FAF7' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Core Capabilities</span>
            <h2 className="section-title">Four Pillars of Waste Intelligence</h2>
            <p className="section-subtitle">
              Engineered to replace manual guesswork with multi-modal sensor telemetry and automated threshold detection.
            </p>
          </div>

          <div className="grid-4">
            <div className="card highlight-card">
              <div className="highlight-icon-box">
                <Activity size={24} />
              </div>
              <h3 className="highlight-title">Intelligent Waste Monitoring</h3>
              <p className="highlight-desc">
                Continuous automated tracking of disposal capacity, active fleet states, and lid positions without human intervention.
              </p>
            </div>

            <div className="card highlight-card">
              <div className="highlight-icon-box">
                <Radio size={24} />
              </div>
              <h3 className="highlight-title">Bin Fill-Level Detection</h3>
              <p className="highlight-desc">
                High-precision ultrasonic acoustic ranging measures waste surface headroom and computes fill percentages in real time.
              </p>
            </div>

            <div className="card highlight-card">
              <div className="highlight-icon-box">
                <Wind size={24} />
              </div>
              <h3 className="highlight-title">Methane Gas Monitoring</h3>
              <p className="highlight-desc">
                Chemical MQ-4 sensor alerts against hazardous combustible methane gas generated by decomposing organic food waste.
              </p>
            </div>

            <div className="card highlight-card">
              <div className="highlight-icon-box">
                <MapPin size={24} />
              </div>
              <h3 className="highlight-title">GPS-Based Location Tracking</h3>
              <p className="highlight-desc">
                Satellite triangulation via u-blox NEO-6M pinpointing bin coordinates for dynamic sanitation collection routing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problem Statement & Our Solution Split */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Design Thinking Foundation</span>
            <h2 className="section-title">Addressing the Community Challenge</h2>
            <p className="section-subtitle">
              Comparing traditional manual waste management bottlenecks with our IoT-powered solution.
            </p>
          </div>

          <div className="split-grid">
            {/* The Problem */}
            <div className="split-card split-card-problem">
              <span className="badge badge-critical" style={{ marginBottom: 14 }}>
                <AlertTriangle size={14} /> The Traditional Problem
              </span>
              <h3>Limitations of Conventional Waste Handling</h3>
              <ul className="split-list">
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#E53935' }}>✕</div>
                  <div><strong>Overflowing Public Bins:</strong> Bins frequently spill onto sidewalks between scheduled collection rounds, attracting strays and pests.</div>
                </li>
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#E53935' }}>✕</div>
                  <div><strong>Manual Inspection:</strong> Sanitation workers waste hours driving to half-empty bins while critical overflowing bins sit unattended.</div>
                </li>
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#E53935' }}>✕</div>
                  <div><strong>Delayed Waste Collection:</strong> Rigid timetables cannot adapt to sudden volume spikes during campus events or community rush hours.</div>
                </li>
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#E53935' }}>✕</div>
                  <div><strong>Unhygienic Surroundings:</strong> Decomposing organic matter generates foul odors and uncontrolled bacterial pathogens.</div>
                </li>
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#E53935' }}>✕</div>
                  <div><strong>Lack of Continuous Monitoring:</strong> Zero remote visibility into bin fullness, chute blockages, or hazardous gas concentration.</div>
                </li>
              </ul>
            </div>

            {/* Our Solution */}
            <div className="split-card split-card-solution">
              <span className="badge badge-normal" style={{ marginBottom: 14 }}>
                <CheckCircle2 size={14} /> Our IoT Innovation
              </span>
              <h3>The Smart Community Waste Tracker Solution</h3>
              <p style={{ marginTop: 10, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                INNOVATORS CREW designed an integrated edge hardware prototype combining the ESP32 microcontroller with acoustic, optical, chemical, and satellite sensors.
              </p>
              <ul className="split-list">
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#2E7D32' }}>✓</div>
                  <div><strong>HC-SR04 Ultrasonic Ranging:</strong> Accurately calculates bin fill percentage from distance to waste surface.</div>
                </li>
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#2E7D32' }}>✓</div>
                  <div><strong>HW-201 IR Obstacle Sensor:</strong> Instantly detects chute blockages or jammed plastic containers.</div>
                </li>
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#2E7D32' }}>✓</div>
                  <div><strong>MQ-4 Gas Sensor:</strong> Continuously monitors methane fumes to prevent foul odors and combustible buildup.</div>
                </li>
                <li className="split-list-item">
                  <div className="split-icon" style={{ color: '#2E7D32' }}>✓</div>
                  <div><strong>u-blox NEO-6M GPS:</strong> Transmits exact coordinates to guide municipal collectors directly to high-priority bins.</div>
                </li>
              </ul>
              <div style={{ marginTop: 24 }}>
                <Link to="/how-it-works" className="btn btn-secondary" style={{ width: '100%' }}>
                  See Complete Architecture & Formula <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Actual Project Photographs Highlight Banner */}
      <section className="section" style={{ backgroundColor: '#F4F7F4' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Tangible Engineering</span>
            <h2 className="section-title">Built with Real Hardware</h2>
            <p className="section-subtitle">
              Every sensor and circuit featured on this website was wired, tested, and calibrated by INNOVATORS CREW.
            </p>
          </div>

          <div className="grid-3">
            <div className="card" style={{ padding: 18 }}>
              <div className="comp-img-holder">
                <img src="/images/ultrasonic-sensor.jpg" alt="HC-SR04 Ultrasonic Distance Sensor" />
              </div>
              <h4>Ultrasonic Fill-Level Sensing</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                Transmits 40 kHz acoustic sound waves to compute exact distance down to waste level.
              </p>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="comp-img-holder">
                <img src="/images/ir-sensor.jpg" alt="HW-201 Infrared Obstacle Proximity Sensor" />
              </div>
              <h4>Chute Blockage Detection</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                Active IR beam detects garbage stuck in bin throat before it blocks entry.
              </p>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="comp-img-holder">
                <img src="/images/gps-module.jpg" alt="NEO-6M GPS Module with Patch Antenna" />
              </div>
              <h4>Geolocation & Fleet Tracking</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                Satellite positioning tracks bin geographical coordinates for route planning.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/hardware" className="btn btn-primary">
              View All Components & Bill of Materials <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Homepage Dashboard Preview (with clear DEMO DATA label) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Interactive Preview</span>
            <h2 className="section-title">Sample Monitoring Dashboard</h2>
            <p className="section-subtitle">
              A high-level glance at illustrative fleet telemetry. Explore the dedicated dashboard page for filtering, details, and notifications.
            </p>
          </div>

          <div className="demo-banner">
            <div className="demo-banner-text">
              <span className="badge badge-demo">DEMO DATA</span>
              <span>Illustrative sample sensor readings for presentation and evaluation. Not connected to live hardware.</span>
            </div>
            <Link to="/dashboard" className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
              Open Full Dashboard <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Quick Fleet Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {sampleBins.map((bin) => (
                <div key={bin.id} className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <div>
                      <strong style={{ fontSize: '1.05rem' }}>{bin.id}</strong> — <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{bin.name}</span>
                    </div>
                    <StatusBadge status={bin.status} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: 6 }}>
                    <span>Fill Level: <strong>{bin.fillLevel}%</strong></span>
                    <span style={{ color: 'var(--text-muted)' }}>{bin.distanceCm} cm headroom</span>
                  </div>
                  <div className="progress-container">
                    <div
                      className={`progress-bar ${
                        bin.status === 'CRITICAL' ? 'progress-critical' :
                        bin.status === 'NEARLY_FULL' ? 'progress-warning' : 'progress-normal'
                      }`}
                      style={{ width: `${bin.fillLevel}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Bar Chart Preview */}
            <div>
              <FillLevelComparisonChart bins={demoBins.slice(0, 5)} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
