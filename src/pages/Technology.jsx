import React, { useState } from 'react';
import { 
  Cpu, Code, Server, Database, Layers, Radio, Eye, Wind, 
  MapPin, Sliders, Activity, Info, CheckCircle2, ArrowRight 
} from 'lucide-react';
import { hardwareTech, softwareTech } from '../data/technologyData';
import { Link } from 'react-router-dom';

export default function Technology() {
  const [filterType, setFilterType] = useState('ALL'); // ALL, HARDWARE, SOFTWARE

  const getHardwareIcon = (name) => {
    switch (name) {
      case 'Cpu': return <Cpu size={22} />;
      case 'Radio': return <Radio size={22} />;
      case 'Eye': return <Eye size={22} />;
      case 'Wind': return <Wind size={22} />;
      case 'MapPin': return <MapPin size={22} />;
      case 'Sliders': return <Sliders size={22} />;
      default: return <Activity size={22} />;
    }
  };

  const getSoftwareIcon = (name) => {
    switch (name) {
      case 'Code': return <Code size={22} />;
      case 'Layers': return <Layers size={22} />;
      case 'Server': return <Server size={22} />;
      case 'Database': return <Database size={22} />;
      default: return <Code size={22} />;
    }
  };

  return (
    <div className="technology-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 20 }}>
            <span className="section-tag">System Stack</span>
            <h1 className="section-title">Technology & Architecture Stack</h1>
            <p className="section-subtitle">
              Comprehensive overview of the hardware modules and software technologies engineered in the <strong>Smart Community Waste Tracker</strong>.
            </p>
          </div>

          {/* Architectural Distinction Banner */}
          <div className="demo-banner">
            <div className="demo-banner-text">
              <Info size={18} style={{ flexShrink: 0 }} />
              <span>
                <strong>Frontend vs. Original Architecture Notice:</strong> This website is built purely with <strong>HTML5, CSS3, React.js, and JavaScript</strong> for public Vercel hosting. Java and Spring Boot represent our original enterprise backend architecture and are documented below for academic evaluation.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="gallery-filter-bar" style={{ marginBottom: 36 }}>
            <button
              className={`filter-btn ${filterType === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilterType('ALL')}
            >
              All Technologies ({hardwareTech.length + softwareTech.length})
            </button>
            <button
              className={`filter-btn ${filterType === 'HARDWARE' ? 'active' : ''}`}
              onClick={() => setFilterType('HARDWARE')}
            >
              Hardware Stack ({hardwareTech.length})
            </button>
            <button
              className={`filter-btn ${filterType === 'SOFTWARE' ? 'active' : ''}`}
              onClick={() => setFilterType('SOFTWARE')}
            >
              Software Stack ({softwareTech.length})
            </button>
          </div>

          {/* HARDWARE STACK SECTION */}
          {(filterType === 'ALL' || filterType === 'HARDWARE') && (
            <div style={{ marginBottom: 56 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div className="highlight-icon-box" style={{ width: 38, height: 38 }}>
                  <Cpu size={20} />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.6rem' }}>Hardware Components & Sensors</h2>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Physical embedded hardware tested on the breadboard prototype
                  </p>
                </div>
              </div>

              <div className="grid-3" style={{ gap: 24 }}>
                {hardwareTech.map((item, idx) => (
                  <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <span className="badge badge-normal" style={{ fontSize: '0.74rem' }}>{item.badge}</span>
                        <div className="highlight-icon-box" style={{ width: 34, height: 34 }}>
                          {getHardwareIcon(item.icon)}
                        </div>
                      </div>

                      <h3 style={{ fontSize: '1.15rem', marginBottom: 6 }}>{item.name}</h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                        Category: <strong>{item.category}</strong>
                      </div>

                      <div style={{ marginBottom: 12 }}>
                        <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--sage-dark)', marginBottom: 4 }}>
                          Role in Architecture:
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-surface-alt)', padding: 10, borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Technical Specs:</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{item.specs}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SOFTWARE STACK SECTION */}
          {(filterType === 'ALL' || filterType === 'SOFTWARE') && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div className="highlight-icon-box" style={{ width: 38, height: 38 }}>
                  <Code size={20} />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.6rem' }}>Software Frameworks & Languages</h2>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Languages, UI libraries, and enterprise backend architecture
                  </p>
                </div>
              </div>

              <div className="grid-3" style={{ gap: 24 }}>
                {softwareTech.map((item, idx) => (
                  <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <span className="badge badge-demo" style={{ fontSize: '0.74rem' }}>{item.badge}</span>
                        <div className="highlight-icon-box" style={{ width: 34, height: 34 }}>
                          {getSoftwareIcon(item.icon)}
                        </div>
                      </div>

                      <h3 style={{ fontSize: '1.15rem', marginBottom: 6 }}>{item.name}</h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                        Category: <strong>{item.category}</strong>
                      </div>

                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--sage-dark)', marginBottom: 4 }}>
                          Role & Function:
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <div style={{
                      marginTop: 14,
                      paddingTop: 10,
                      borderTop: '1px solid var(--border-subtle)',
                      fontSize: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      color: item.websiteUsage.includes('Actively') ? '#2E7D32' : '#7E9289'
                    }}>
                      <CheckCircle2 size={14} />
                      <strong>{item.websiteUsage}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/gallery" className="btn btn-primary">
              View Project Gallery & Circuit Photos <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
