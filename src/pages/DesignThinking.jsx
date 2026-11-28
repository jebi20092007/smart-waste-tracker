import React, { useState } from 'react';
import { 
  Heart, Compass, Lightbulb, Wrench, CheckCircle, ArrowRight, 
  Layers, ShieldCheck, Sparkles, Cpu, Radio, Eye 
} from 'lucide-react';
import { designThinkingStages } from '../data/designThinkingData';

export default function DesignThinking() {
  const [selectedStage, setSelectedStage] = useState(0);

  const stageIcons = [Heart, Compass, Lightbulb, Wrench, CheckCircle];

  return (
    <div className="design-thinking-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 28 }}>
            <span className="section-tag">Academic Framework</span>
            <h1 className="section-title">Design Thinking Methodology</h1>
            <p className="section-subtitle">
              How <strong>INNOVATORS CREW</strong> applied the 5-stage human-centered Design Thinking framework to solve manual waste monitoring inefficiencies.
            </p>
          </div>

          {/* Visual Sequence Bar: EMPATHIZE → DEFINE → IDEATE → PROTOTYPE → TEST */}
          <div className="dt-sequence-bar">
            {designThinkingStages.map((stage, idx) => {
              const Icon = stageIcons[idx];
              const isSelected = selectedStage === idx;
              return (
                <React.Fragment key={stage.id}>
                  <div
                    className="dt-seq-step"
                    style={{
                      cursor: 'pointer',
                      opacity: isSelected ? 1 : 0.75,
                      transform: isSelected ? 'scale(1.05)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onClick={() => setSelectedStage(idx)}
                  >
                    <div
                      className="dt-seq-circle"
                      style={{
                        backgroundColor: isSelected ? 'var(--sage-primary)' : 'var(--sage-wash)',
                        color: isSelected ? '#FFFFFF' : 'var(--sage-primary)'
                      }}
                    >
                      <Icon size={14} />
                    </div>
                    <span>{stage.name}</span>
                  </div>
                  {idx < designThinkingStages.length - 1 && (
                    <div className="dt-seq-arrow">→</div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Stage Deep Dive */}
      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: '36px', marginBottom: 48, border: '1.5px solid var(--border-medium)' }}>
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span className="badge badge-normal" style={{ fontSize: '0.82rem' }}>
                    Stage {designThinkingStages[selectedStage].stageNumber}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    Human-Centered Engineering
                  </span>
                </div>

                <h2 style={{ fontSize: '2.2rem', marginBottom: 8, color: 'var(--sage-dark)' }}>
                  {designThinkingStages[selectedStage].name}
                </h2>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 16 }}>
                  {designThinkingStages[selectedStage].tagline}
                </h3>
                <p style={{ fontSize: '0.98rem', lineHeight: 1.7, marginBottom: 20 }}>
                  {designThinkingStages[selectedStage].overview}
                </p>

                {designThinkingStages[selectedStage].problemStatement && (
                  <div style={{
                    padding: '16px 20px',
                    backgroundColor: 'var(--sage-wash)',
                    borderLeft: '4px solid var(--sage-primary)',
                    borderRadius: 'var(--radius-sm)',
                    marginBottom: 20
                  }}>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--sage-dark)', marginBottom: 4 }}>
                      Synthesized Problem Statement:
                    </div>
                    <div style={{ fontSize: '0.95rem', fontStyle: 'italic', color: 'var(--text-primary)' }}>
                      "{designThinkingStages[selectedStage].problemStatement}"
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {selectedStage > 0 && (
                    <button
                      className="btn btn-secondary"
                      onClick={() => setSelectedStage(selectedStage - 1)}
                    >
                      ← Previous Stage
                    </button>
                  )}
                  {selectedStage < designThinkingStages.length - 1 && (
                    <button
                      className="btn btn-primary"
                      onClick={() => setSelectedStage(selectedStage + 1)}
                    >
                      Next Stage: {designThinkingStages[selectedStage + 1].name} →
                    </button>
                  )}
                </div>
              </div>

              {/* Stage Photo Card */}
              <div>
                <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)' }}>
                  <img
                    src={designThinkingStages[selectedStage].image}
                    alt={designThinkingStages[selectedStage].name}
                    style={{ width: '100%', height: '360px', objectFit: 'cover' }}
                  />
                  <div style={{ padding: '16px 20px', backgroundColor: '#FFFFFF' }}>
                    <span className="badge badge-demo" style={{ marginBottom: 6 }}>Actual Project Asset</span>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {designThinkingStages[selectedStage].summary}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Distinct Cards detailing All Stages */}
          <div className="section-header">
            <span className="section-tag">Complete Roadmap</span>
            <h2 className="section-title">The Five Stages at a Glance</h2>
            <p className="section-subtitle">
              Every phase translated directly into concrete engineering actions by INNOVATORS CREW.
            </p>
          </div>

          <div className="grid-3" style={{ gap: 28 }}>
            {designThinkingStages.map((stage, i) => {
              const Icon = stageIcons[i];
              return (
                <div
                  key={stage.id}
                  className={`card ${selectedStage === i ? 'card-selected' : ''}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    borderColor: selectedStage === i ? 'var(--sage-primary)' : 'var(--border-subtle)',
                    boxShadow: selectedStage === i ? 'var(--shadow-md)' : 'var(--shadow-sm)'
                  }}
                  onClick={() => {
                    setSelectedStage(i);
                    window.scrollTo({ top: 350, behavior: 'smooth' });
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                      <span className="timeline-phase-label">STAGE {stage.stageNumber}</span>
                      <div className="highlight-icon-box" style={{ width: 38, height: 38 }}>
                        <Icon size={18} />
                      </div>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{stage.name}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 16 }}>
                      {stage.tagline}
                    </p>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 18 }}>
                      {stage.summary}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
                      {stage.keyFocusAreas.map((fa, faIdx) => (
                        <div key={faIdx} style={{ fontSize: '0.84rem' }}>
                          <strong style={{ color: 'var(--sage-dark)' }}>• {fa.title}:</strong>{' '}
                          <span style={{ color: 'var(--text-secondary)' }}>{fa.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: 20, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--sage-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      Explore Stage {stage.stageNumber} <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
