import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, Target, HeartHandshake, ShieldAlert, Cpu, 
  Leaf, ArrowRight, Zap, RefreshCw, BarChart2 
} from 'lucide-react';

export default function About() {
  const objectives = [
    {
      title: "Reduce Manual Waste-Bin Inspection",
      desc: "Eliminate repetitive, blind physical inspection patrols by replacing guesswork with remote automated telemetry.",
      icon: RefreshCw
    },
    {
      title: "Identify Nearly Full Bins Ahead of Time",
      desc: "Provide proactive warnings when bins reach 80% to 90% capacity, giving sanitation personnel sufficient buffer before overflow.",
      icon: Target
    },
    {
      title: "Monitor Hazardous Gas Accumulation",
      desc: "Continuously detect combustible or malodorous methane (CH4) emissions produced during organic breakdown inside the container.",
      icon: ShieldAlert
    },
    {
      title: "Track Fleet Bin Coordinates",
      desc: "Maintain geographic awareness of all deployed community bins using onboard GPS for seamless asset management.",
      icon: Cpu
    },
    {
      title: "Optimize Waste Collection Logistics",
      desc: "Enable dynamic routing that guides waste trucks only to containers that genuinely require servicing, reducing vehicle carbon footprint.",
      icon: BarChart2
    },
    {
      title: "Promote Cleaner, Healthier Communities",
      desc: "Eradicate littering, pest breeding grounds, and bad smells, elevating public hygiene standards across neighborhoods.",
      icon: Leaf
    }
  ];

  const expectedBenefits = [
    {
      metric: "Operational Efficiency",
      title: "Demand-Driven Collection",
      desc: "Shifting from rigid calendar schedules to real-time necessity ensures resources are utilized where they are needed most."
    },
    {
      metric: "Environmental Health",
      title: "Odor & Pest Mitigation",
      desc: "Early alerts prevent trash from sitting for days in tropical heat, cutting disease vectors and toxic decomposition fumes."
    },
    {
      metric: "Community Satisfaction",
      title: "Pristine Public Walkways",
      desc: "Citizens, students, and visitors experience consistently clean streets without unsightly overflowing containers."
    },
    {
      metric: "Data-Driven Planning",
      title: "Actionable Insights",
      desc: "Historical accumulation curves empower city and campus administrators to place bins precisely where demand is highest."
    }
  ];

  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 24 }}>
            <span className="section-tag">About Our Project</span>
            <h1 className="section-title">Smart Community Waste Tracker</h1>
            <p className="section-subtitle">
              An IoT-based design thinking initiative developed by <strong>INNOVATORS CREW</strong> to transform
              waste management from reactive cleanups to proactive, data-driven environmental care.
            </p>
          </div>
        </div>
      </section>

      {/* Overview & System Architecture Concept */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="section-tag">Project Overview</span>
              <h2 style={{ fontSize: '1.9rem', marginBottom: 18 }}>
                Intelligent Edge Sensing for Cleaner Living
              </h2>
              <p style={{ marginBottom: 16, lineHeight: 1.7 }}>
                The <strong>Smart Community Waste Tracker Management System</strong> addresses one of the most persistent civic challenges faced by residential neighborhoods, educational campuses, and urban centers: overflowing, unmonitored waste bins.
              </p>
              <p style={{ marginBottom: 16, lineHeight: 1.7 }}>
                At the core of our system is an <strong>ESP32 microcontroller</strong> that interfaces with an array of specialized physical sensors. Rather than observing bins as passive trash receptacles, our prototype transforms them into intelligent IoT nodes that collect, process, and transmit vital environmental metrics:
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={18} color="#4F7965" />
                  <span><strong>Waste Fill Levels:</strong> Measured via HC-SR04 ultrasonic distance sensing.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={18} color="#4F7965" />
                  <span><strong>Waste Presence & Chute Blockages:</strong> Detected via HW-201 infrared obstacle sensor.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={18} color="#4F7965" />
                  <span><strong>Methane Gas Concentration:</strong> Gauged via chemical MQ-4 gas sensing.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={18} color="#4F7965" />
                  <span><strong>Geographical Location:</strong> Triangulated via u-blox NEO-6M satellite GPS.</span>
                </li>
              </ul>
              <div style={{ display: 'flex', gap: 12 }}>
                <Link to="/design-thinking" className="btn btn-primary">
                  Explore Design Thinking <ArrowRight size={16} />
                </Link>
                <Link to="/hardware" className="btn btn-secondary">
                  View Hardware Components
                </Link>
              </div>
            </div>

            {/* Actual Prototype Image */}
            <div>
              <div className="card" style={{ padding: 12 }}>
                <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                  <img
                    src="/images/circuit-wiring-leds.jpg"
                    alt="Actual Prototype Circuit Breadboard with LEDs and ESP32"
                    style={{ width: '100%', height: '380px', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '16px 12px 6px' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--sage-dark)', textTransform: 'uppercase' }}>
                    Actual Prototyping Bench
                  </div>
                  <div style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                    Breadboard circuit showing ESP32, current-limiting resistors, and red/green status signaling LEDs.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Objectives */}
      <section className="section" style={{ backgroundColor: '#F8FAF7' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Strategic Goals</span>
            <h2 className="section-title">Our Project Objectives</h2>
            <p className="section-subtitle">
              Specific targets guiding our hardware calibration, software interface, and civic impact vision.
            </p>
          </div>

          <div className="grid-3">
            {objectives.map((obj, i) => {
              const IconComp = obj.icon;
              return (
                <div key={i} className="card">
                  <div className="highlight-icon-box" style={{ marginBottom: 16 }}>
                    <IconComp size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 10 }}>{obj.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {obj.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expected Benefits */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Value Proposition</span>
            <h2 className="section-title">Expected Community & Environmental Benefits</h2>
            <p className="section-subtitle">
              How transitioning to intelligent waste tracking benefits municipalities, institutions, and citizens alike.
            </p>
          </div>

          <div className="grid-4">
            {expectedBenefits.map((item, idx) => (
              <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span className="badge badge-normal" style={{ marginBottom: 14 }}>{item.metric}</span>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: 8 }}>{item.title}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: 48, background: 'linear-gradient(135deg, var(--sage-wash), var(--mint-wash))', padding: '36px 40px', border: '1px solid var(--border-medium)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
              <div style={{ maxWidth: 680 }}>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--sage-dark)', marginBottom: 8 }}>
                  Curious about how we engineered the solution?
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                  Walk through the five iterative stages of our college Design Thinking project: Empathize, Define, Ideate, Prototype, and Test.
                </p>
              </div>
              <Link to="/design-thinking" className="btn btn-primary">
                View Design Thinking Journey <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
