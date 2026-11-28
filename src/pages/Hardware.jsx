import React, { useState } from 'react';
import { 
  Cpu, IndianRupee, Layers, CheckCircle2, AlertCircle, 
  HelpCircle, Sparkles, Filter, ExternalLink 
} from 'lucide-react';
import { componentsList, bomSummary } from '../data/componentsData';
import { Link } from 'react-router-dom';

export default function Hardware() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Microcontroller", "Fill Level Sensor", "Blockage Sensor", "Location Module", "Gas Detection", "Actuator", "Prototyping Platform"];

  const filteredComponents = selectedCategory === "All" 
    ? componentsList 
    : componentsList.filter(c => c.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="hardware-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 20 }}>
            <span className="section-tag">Tangible Embedded System</span>
            <h1 className="section-title">Hardware Architecture & Components</h1>
            <p className="section-subtitle">
              Detailed specifications, working principles, indicative Indian market estimates, and the complete Bill of Materials (BOM) for the <strong>Smart Community Waste Tracker</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Bill of Materials (BOM) Section */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 32 }}>
            <span className="section-tag">Bill of Materials (BOM)</span>
            <h2 className="section-title">Estimated Component Cost Table</h2>
            <p className="section-subtitle">
              Comprehensive hardware cost breakdown based on indicative Indian retail prototyping rates.
            </p>
          </div>

          {/* Total Cost Highlight Card */}
          <div className="bom-total-card">
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--sage-dark)', letterSpacing: '0.06em' }}>
                Estimated Hardware Prototype Cost
              </div>
              <div className="bom-total-amount">
                ₹{bomSummary.estimatedTotalCostINR.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {bomSummary.totalComponents} unique component types ({bomSummary.totalUnits} total units)
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="badge badge-normal">Indicative Prototyping BOM</span>
            </div>
          </div>

          {/* Cost Table */}
          <div className="bom-table-wrapper">
            <table className="bom-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>S.No.</th>
                  <th>Component Name & Role</th>
                  <th>Category</th>
                  <th style={{ textAlign: 'center' }}>Quantity</th>
                  <th style={{ textAlign: 'right' }}>Est. Unit Price (₹)</th>
                  <th style={{ textAlign: 'right' }}>Est. Total Price (₹)</th>
                </tr>
              </thead>
              <tbody>
                {componentsList.map((item, index) => (
                  <tr key={item.id}>
                    <td><strong>{index + 1}</strong></td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.purpose.substring(0, 75)}...</div>
                    </td>
                    <td>
                      <span className="badge badge-demo" style={{ fontSize: '0.74rem' }}>{item.category}</span>
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 600 }}>{item.quantity}</td>
                    <td style={{ textAlign: 'right' }}>₹{item.unitPriceINR.toLocaleString('en-IN')}</td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--sage-dark)' }}>
                      ₹{item.totalPriceINR.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ backgroundColor: 'var(--sage-wash)', fontWeight: 800 }}>
                  <td colSpan="3" style={{ textAlign: 'right', paddingRight: 20 }}>
                    ESTIMATED TOTAL HARDWARE COST:
                  </td>
                  <td style={{ textAlign: 'center' }}>{bomSummary.totalUnits} Units</td>
                  <td></td>
                  <td style={{ textAlign: 'right', fontSize: '1.1rem', color: 'var(--sage-dark)' }}>
                    ₹{bomSummary.estimatedTotalCostINR.toLocaleString('en-IN')}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Mandatory BOM Disclaimer Box */}
          <div className="bom-disclaimer-box">
            <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 2, color: '#B78103' }} />
            <div>
              <strong>Indicative Academic Cost Disclaimer:</strong> {bomSummary.disclaimer}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Component Showcase Cards */}
      <section className="section" style={{ backgroundColor: '#F8FAF7' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Component Technical Details</span>
            <h2 className="section-title">Hardware Showcase & Principles</h2>
            <p className="section-subtitle">
              Explore the working principle, technical specifications, and role of each physical component in our waste tracking prototype.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="gallery-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="component-card-grid">
            {filteredComponents.map((item) => (
              <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="comp-img-holder">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span className="badge badge-normal" style={{ fontSize: '0.74rem' }}>{item.category}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', marginBottom: 10, color: 'var(--text-primary)' }}>
                    {item.name}
                  </h3>

                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--sage-dark)' }}>
                      Purpose in System:
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {item.purpose}
                    </p>
                  </div>

                  <div style={{ marginBottom: 14, backgroundColor: 'var(--bg-surface-alt)', padding: 12, borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                      Working Principle:
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {item.workingPrinciple}
                    </p>
                  </div>

                  {item.technicalSpecs && (
                    <div>
                      <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
                        Key Technical Specs:
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {item.technicalSpecs.map((spec, sIdx) => (
                          <li key={sIdx}>• {spec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="comp-meta-row">
                  <div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Est. Unit Price:</span>
                    <div className="comp-price-tag">₹{item.unitPriceINR.toLocaleString('en-IN')}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Est. Total ({item.quantity}x):</span>
                    <div className="comp-price-tag" style={{ color: 'var(--text-primary)' }}>
                      ₹{item.totalPriceINR.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link to="/how-it-works" className="btn btn-primary">
              Learn How These Components Work Together <ExternalLink size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
