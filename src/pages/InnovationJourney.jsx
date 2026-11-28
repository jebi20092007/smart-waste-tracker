import React from 'react';
import { 
  CheckCircle2, Compass, Cpu, Code, Wrench, Sparkles, 
  Quote, ArrowRight, Layers 
} from 'lucide-react';
import { journeyPhases, journeyClosingQuote } from '../data/journeyData';
import { Link } from 'react-router-dom';

export default function InnovationJourney() {
  const phaseIcons = [Compass, Layers, Cpu, Code, Wrench];

  return (
    <div className="innovation-journey-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 20 }}>
            <span className="section-tag">Project Evolution</span>
            <h1 className="section-title">OUR INNOVATION JOURNEY</h1>
            <p className="section-subtitle" style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--sage-dark)' }}>
              From Problem to Innovation
            </p>
            <p style={{ marginTop: 10, maxWidth: 680, marginInline: 'auto', color: 'var(--text-secondary)' }}>
              The step-by-step technical odyssey of <strong>INNOVATORS CREW</strong>: transforming a pervasive community sanitation challenge into an integrated, multi-sensor IoT waste tracking ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Milestone Timeline */}
      <section className="section">
        <div className="container">
          <div className="timeline-wrapper">
            <div className="timeline-line"></div>

            {journeyPhases.map((phase, idx) => {
              const IconComp = phaseIcons[idx];
              return (
                <div key={phase.phase} className="timeline-item">
                  {/* Numbered Stage Node */}
                  <div className="timeline-node">
                    {phase.phase}
                  </div>

                  {/* Stage Card */}
                  <div className="timeline-content">
                    <div className="timeline-card">
                      <div className="timeline-badge-row">
                        <span className="timeline-phase-label">{phase.phaseLabel}</span>
                        <div className="highlight-icon-box" style={{ width: 32, height: 32 }}>
                          <IconComp size={16} />
                        </div>
                      </div>

                      <h2 className="timeline-title">{phase.title}</h2>
                      <h4 className="timeline-subtitle">{phase.subtitle}</h4>

                      <p className="timeline-narrative">{phase.narrative}</p>

                      <div style={{ marginBottom: 16 }}>
                        <strong style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                          Milestones & Key Activities:
                        </strong>
                        <ul className="timeline-bullets" style={{ marginTop: 10 }}>
                          {phase.bulletPoints.map((bullet, bIdx) => (
                            <li key={bIdx} className="timeline-bullet-item">
                              <CheckCircle2 size={16} color="#4F7965" style={{ flexShrink: 0, marginTop: 2 }} />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Actual Project Photograph Showcase */}
                      <div className="timeline-img-box">
                        <img
                          src={phase.image}
                          alt={`${phase.title} - Actual project asset`}
                        />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                        <span className="badge badge-demo">Actual Project Asset</span>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          Documented by INNOVATORS CREW
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Inspirational Bottom Quote Box */}
          <div className="card" style={{
            maxWidth: 820,
            margin: '40px auto 0',
            textAlign: 'center',
            padding: '44px 36px',
            background: 'linear-gradient(135deg, var(--sage-wash), var(--mint-wash))',
            border: '1.5px solid var(--border-medium)',
            borderRadius: 'var(--radius-xl)'
          }}>
            <Quote size={36} color="#4F7965" style={{ margin: '0 auto 16px', opacity: 0.6 }} />
            <blockquote style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              fontStyle: 'italic',
              color: 'var(--sage-dark)',
              lineHeight: 1.6,
              marginBottom: 16
            }}>
              "{journeyClosingQuote}"
            </blockquote>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
              — INNOVATORS CREW
            </div>
            <div style={{ marginTop: 24 }}>
              <Link to="/hardware" className="btn btn-primary">
                Explore Hardware & Components <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
