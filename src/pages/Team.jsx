import React from 'react';
import { 
  Users, Sparkles, Heart, ShieldCheck, Cpu, Code, Lightbulb, 
  Target, ArrowRight, Quote, Award 
} from 'lucide-react';
import { teamInfo } from '../data/teamData';
import { Link } from 'react-router-dom';

export default function Team() {
  const roleIcons = [Cpu, Code, Lightbulb, ShieldCheck];

  return (
    <div className="team-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 20 }}>
            <span className="section-tag">{teamInfo.teamName}</span>
            <h1 className="section-title">The Minds Behind the Innovation</h1>
            <p className="section-subtitle">
              Meet the student engineering and design thinking team behind the <strong>Smart Community Waste Tracker Management System</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            {/* Mission Statement Card */}
            <div className="card" style={{
              background: 'linear-gradient(135deg, var(--sage-wash), var(--mint-wash))',
              border: '1.5px solid var(--border-medium)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '36px 32px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div className="highlight-icon-box" style={{ width: 36, height: 36 }}>
                  <Target size={18} />
                </div>
                <span className="timeline-phase-label">Team Mission Statement</span>
              </div>
              <blockquote style={{
                fontSize: '1.35rem',
                fontWeight: 700,
                color: 'var(--sage-dark)',
                lineHeight: 1.5,
                marginBottom: 16
              }}>
                "{teamInfo.mission}"
              </blockquote>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Guiding our design thinking research and hardware prototyping.
              </div>
            </div>

            {/* Vision & Values Card */}
            <div className="card" style={{ padding: '36px 32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div className="highlight-icon-box" style={{ width: 36, height: 36 }}>
                  <Award size={18} />
                </div>
                <span className="timeline-phase-label">Our Project Vision</span>
              </div>
              <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
                {teamInfo.vision}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {teamInfo.values.map((v, i) => (
                  <div key={i} style={{ fontSize: '0.86rem' }}>
                    <strong style={{ color: 'var(--sage-dark)' }}>• {v.title}:</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)' }}>{v.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Member Cards */}
      <section className="section" style={{ backgroundColor: '#F8FAF7' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Team Roster</span>
            <h2 className="section-title">Core Team Members</h2>
            <p className="section-subtitle">
              Multidisciplinary collaboration driving embedded prototyping, firmware development, user experience design, and project verification.
            </p>
          </div>

          <div className="grid-4" style={{ gap: 24 }}>
            {teamInfo.members.map((member, idx) => {
              const IconComp = roleIcons[idx % roleIcons.length];
              return (
                <div key={member.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    {/* Avatar Icon Box */}
                    <div style={{
                      width: 68,
                      height: 68,
                      borderRadius: 'var(--radius-full)',
                      background: 'linear-gradient(135deg, var(--sage-soft), var(--mint-light))',
                      color: 'var(--sage-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 18,
                      border: '3px solid #FFFFFF',
                      boxShadow: 'var(--shadow-sm)'
                    }}>
                      <IconComp size={28} />
                    </div>

                    <span className="badge badge-normal" style={{ fontSize: '0.72rem', marginBottom: 10 }}>
                      {member.badge}
                    </span>

                    <h3 style={{ fontSize: '1.15rem', marginBottom: 4, color: 'var(--text-primary)' }}>
                      {member.name}
                    </h3>

                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--sage-primary)', marginBottom: 14 }}>
                      {member.role}
                    </div>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 18 }}>
                      {member.bio}
                    </p>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
                      Competencies:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {member.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="tag-badge" style={{ fontSize: '0.72rem' }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Collaborative Culture Callout */}
          <div className="card" style={{
            marginTop: 48,
            textAlign: 'center',
            padding: '36px 30px',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--border-medium)'
          }}>
            <h3 style={{ fontSize: '1.35rem', marginBottom: 10 }}>
              Engineering with Empathy & Teamwork
            </h3>
            <p style={{ maxWidth: 640, margin: '0 auto 20px', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              Our project represents the synthesis of mechanical, electronic, software, and human factors. Every team member contributed to testing circuits, calibrating sensors, and building our college presentation.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
              <Link to="/journey" className="btn btn-secondary">
                Read Innovation Journey
              </Link>
              <Link to="/dashboard" className="btn btn-primary">
                Explore Live Demo Dashboard <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
