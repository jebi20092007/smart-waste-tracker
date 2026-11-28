import React, { useState } from 'react';
import { 
  Image as ImageIcon, Filter, Maximize2, Tag, ArrowRight, 
  ExternalLink, Sparkles, X, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { galleryCategories, galleryItems } from '../data/galleryData';
import Modal from '../components/Modal';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (index) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const currentItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <div className="gallery-page">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: 40, backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 20 }}>
            <span className="section-tag">Visual Documentation</span>
            <h1 className="section-title">Project Gallery</h1>
            <p className="section-subtitle">
              Authentic photographic documentation of the hardware prototype, sensor interconnects, application dashboard, and bench testing by <strong>INNOVATORS CREW</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          {/* Category Filter Pills */}
          <div className="gallery-filter-bar">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveLightboxIndex(null);
                }}
              >
                {cat} {cat === 'All' ? `(${galleryItems.length})` : ''}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="gallery-grid">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="gallery-card"
                onClick={() => openLightbox(index)}
              >
                <div className="gallery-img-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
                <div className="gallery-info">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="badge badge-normal" style={{ fontSize: '0.72rem' }}>{item.category}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Maximize2 size={12} /> Click to expand
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 8, color: 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {item.description}
                  </p>

                  <div className="gallery-tag-row">
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="tag-badge">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {currentItem && (
        <Modal isOpen={activeLightboxIndex !== null} onClose={closeLightbox}>
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingRight: 40 }}>
              <div>
                <span className="badge badge-normal" style={{ marginBottom: 4 }}>{currentItem.category}</span>
                <h3 style={{ fontSize: '1.25rem' }}>{currentItem.title}</h3>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {activeLightboxIndex + 1} of {filteredItems.length}
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="modal-image"
              />

              {/* Prev / Next Controls */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    style={{
                      position: 'absolute',
                      left: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
                      color: 'var(--text-primary)'
                    }}
                    aria-label="Previous Image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    onClick={nextImage}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
                      color: 'var(--text-primary)'
                    }}
                    aria-label="Next Image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>
              {currentItem.description}
            </p>

            <div className="gallery-tag-row">
              {currentItem.tags.map((tag, tIdx) => (
                <span key={tIdx} className="tag-badge">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
