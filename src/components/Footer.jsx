import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Heart, ArrowUpRight, ShieldCheck, Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        {/* Brand and Mission Column */}
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            <div className="brand-icon-wrapper">
              <Trash2 className="brand-icon" size={20} />
            </div>
            <div>
              <div className="footer-team-tag">INNOVATORS CREW</div>
              <h3 className="footer-title">Smart Community Waste Tracker</h3>
            </div>
          </div>
          <p className="footer-description">
            An IoT-driven environmental technology initiative developed for our college Design Thinking project.
            Combining multi-sensor hardware (ESP32, Ultrasonic, IR, MQ-4, GPS) with intuitive web visualization
            to build cleaner, more sustainable communities.
          </p>
          <div className="footer-badges">
            <span className="badge badge-normal">
              <ShieldCheck size={13} /> Design Thinking Project
            </span>
            <span className="badge badge-demo">
              <Cpu size={13} /> IoT & Embedded Systems
            </span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Project Exploration</h4>
          <ul className="footer-links">
            <li><Link to="/">Home Overview</Link></li>
            <li><Link to="/about">About Our Project</Link></li>
            <li><Link to="/design-thinking">5-Stage Design Thinking</Link></li>
            <li><Link to="/journey">Our Innovation Journey</Link></li>
            <li><Link to="/how-it-works">How It Works (Data Flow)</Link></li>
          </ul>
        </div>

        {/* Technical & Hardware Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Technical Specs</h4>
          <ul className="footer-links">
            <li><Link to="/hardware">Hardware & Bill of Materials</Link></li>
            <li><Link to="/dashboard">Interactive Demo Dashboard</Link></li>
            <li><Link to="/technology">Technology Stack</Link></li>
            <li><Link to="/gallery">Prototype Gallery & Lightbox</Link></li>
            <li><Link to="/team">INNOVATORS CREW Team</Link></li>
          </ul>
        </div>

        {/* Deployment & Architecture Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Deployment & Status</h4>
          <p className="footer-subtext">
            Frontend-only React Single Page Application optimized for public deployment on Vercel.
          </p>
          <div className="footer-deployment-card">
            <div className="deployment-label">Vercel Production Target</div>
            <div className="deployment-url">
              innovators-crew-waste-tracker.vercel.app
            </div>
            <div className="deployment-status">
              <span className="status-dot"></span> Live Static Client
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <div className="footer-copyright">
            © {new Date().getFullYear()} <strong>INNOVATORS CREW</strong>. Smart Community Waste Tracker Management System. All rights reserved.
          </div>
          <div className="footer-credit">
            Developed with <Heart size={14} className="heart-icon" /> for College Design Thinking Showcase
          </div>
        </div>
      </div>
    </footer>
  );
}
