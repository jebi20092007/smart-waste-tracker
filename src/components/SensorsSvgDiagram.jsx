import React, { useState } from 'react';
import { Radio, Eye, Wind, MapPin, Cpu, Wifi, Monitor, ArrowRight, Check } from 'lucide-react';

export default function SensorsSvgDiagram() {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Step 1: Multi-Sensor Data Collection",
      subtitle: "Edge Environmental Sensing",
      desc: "Four specialized sensory nodes continuously probe physical bin variables: HC-SR04 measures waste surface headroom, HW-201 checks entry chute clearance, MQ-4 samples methane emissions, and NEO-6M locks GPS satellite coordinates.",
      icon: Radio,
      badge: "Sensory Inputs"
    },
    {
      id: 2,
      title: "Step 2: ESP32 Microcontroller Processing",
      subtitle: "Data Aggregation & Fill Computation",
      desc: "The dual-core ESP32 digitizes sensor voltages, executes debounce and averaging filters, and calculates the exact fill percentage using the calibrated height formula.",
      icon: Cpu,
      badge: "Edge Computation"
    },
    {
      id: 3,
      title: "Step 3: Wireless Wi-Fi Communication",
      subtitle: "Telemetric Transmission",
      desc: "The ESP32 packages telemetry into structured JSON payloads and broadcasts them wirelessly over 2.4 GHz 802.11 b/g/n Wi-Fi networks to local gateways or servers.",
      icon: Wifi,
      badge: "Wireless Link"
    },
    {
      id: 4,
      title: "Step 4: Data Visualization Dashboard",
      subtitle: "Proactive Community Monitoring",
      desc: "The frontend application transforms raw numbers into intuitive visual cues: color-coded fleet cards, urgency notifications, methane status dials, and map markers.",
      icon: Monitor,
      badge: "Frontend UI"
    }
  ];

  return (
    <div className="diagram-wrapper card">
      <div className="diagram-header">
        <div>
          <span className="section-tag">System Data Flow</span>
          <h3 className="diagram-title">End-to-End Architectural Pipeline</h3>
        </div>
        <div className="step-pills">
          {[1, 2, 3, 4].map((stepNum) => (
            <button
              key={stepNum}
              className={`step-pill-btn ${activeStep === stepNum ? 'active' : ''}`}
              onClick={() => setActiveStep(stepNum)}
            >
              Step {stepNum}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Visual Flow Diagram */}
      <div className="svg-flow-container">
        <div className="flow-nodes-grid">
          {/* Node 1: Sensors */}
          <div
            className={`flow-node-card ${activeStep === 1 ? 'flow-node-active' : ''}`}
            onClick={() => setActiveStep(1)}
          >
            <div className="node-icon-header">
              <span className="node-step-tag">01</span>
              <span className="node-badge">SENSORS</span>
            </div>
            <div className="node-title">Data Collection</div>
            <ul className="node-sub-items">
              <li><Radio size={12} /> HC-SR04 Ultrasonic</li>
              <li><Eye size={12} /> HW-201 IR Sensor</li>
              <li><Wind size={12} /> MQ-4 Methane</li>
              <li><MapPin size={12} /> NEO-6M GPS</li>
            </ul>
          </div>

          <div className="flow-connector-arrow">
            <ArrowRight size={22} />
          </div>

          {/* Node 2: ESP32 */}
          <div
            className={`flow-node-card ${activeStep === 2 ? 'flow-node-active' : ''}`}
            onClick={() => setActiveStep(2)}
          >
            <div className="node-icon-header">
              <span className="node-step-tag">02</span>
              <span className="node-badge">EDGE MCU</span>
            </div>
            <div className="node-title">ESP32 Processing</div>
            <p className="node-text">
              Dual-Core LX6 converts timing & analog levels into fill %, gas ppm, and blockage flags.
            </p>
          </div>

          <div className="flow-connector-arrow">
            <ArrowRight size={22} />
          </div>

          {/* Node 3: Wi-Fi */}
          <div
            className={`flow-node-card ${activeStep === 3 ? 'flow-node-active' : ''}`}
            onClick={() => setActiveStep(3)}
          >
            <div className="node-icon-header">
              <span className="node-step-tag">03</span>
              <span className="node-badge">TELEMETRY</span>
            </div>
            <div className="node-title">Wi-Fi Comm</div>
            <p className="node-text">
              2.4 GHz 802.11 b/g/n wireless protocol transmits sensor packets in real time.
            </p>
          </div>

          <div className="flow-connector-arrow">
            <ArrowRight size={22} />
          </div>

          {/* Node 4: Dashboard */}
          <div
            className={`flow-node-card ${activeStep === 4 ? 'flow-node-active' : ''}`}
            onClick={() => setActiveStep(4)}
          >
            <div className="node-icon-header">
              <span className="node-step-tag">04</span>
              <span className="node-badge">VISUALIZATION</span>
            </div>
            <div className="node-title">Web Dashboard</div>
            <p className="node-text">
              React client renders intuitive cards, fill progress meters, and dispatch alerts.
            </p>
          </div>
        </div>
      </div>

      {/* Active Step Explainer Box */}
      <div className="active-step-explainer">
        <div className="explainer-header">
          <div className="explainer-badge-row">
            <span className="badge badge-normal">{steps[activeStep - 1].badge}</span>
            <span className="explainer-step-title">{steps[activeStep - 1].title}</span>
          </div>
          <span className="explainer-subtitle">{steps[activeStep - 1].subtitle}</span>
        </div>
        <p className="explainer-desc">{steps[activeStep - 1].desc}</p>
      </div>
    </div>
  );
}
