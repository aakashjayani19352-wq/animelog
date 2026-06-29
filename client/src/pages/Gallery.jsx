import { useState } from 'react';

const GALLERY_IMAGES = [
  { src: '/media/gallery-anime-1.jpg', label: 'Anime Art' },
  { src: '/media/gallery-anime-2.jpg', label: 'Epic Scene' },
  { src: '/media/anime1.jpg', label: 'Spotlight' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className="page">
      {/* Header */}
      <div style={{ padding: '60px 40px 40px', background: 'linear-gradient(to bottom, rgba(6,182,212,0.08), transparent)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p className="section-label">Creative</p>
          <h1 className="section-title" style={{ textAlign: 'left' }}>🖼️ Gallery</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Art, edits, screenshots and the moments that hit different
          </p>
        </div>
      </div>

      {/* Image Grid */}
      <div className="section">
        <div className="section-header">
          <p className="section-label">Visuals</p>
          <h2 className="section-title">Anime Artwork</h2>
        </div>

        <div className="gallery-grid">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="gallery-item" onClick={() => setLightbox(img)}>
              <img src={img.src} alt={img.label}
                onError={e => {
                  e.target.parentElement.style.background = 'var(--bg-card)';
                  e.target.style.display = 'none';
                }}
              />
              <div className="gallery-overlay">
                <span style={{ fontSize: '28px' }}>🔍</span>
              </div>
            </div>
          ))}
        </div>

        {/* Video Section */}
        <div style={{ marginTop: '60px' }}>
          <div className="section-header">
            <p className="section-label">Media</p>
            <h2 className="section-title">🎬 Video Showcase</h2>
          </div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div className="card" style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
              <video width="400" controls style={{ display: 'block', maxWidth: '100%' }}>
                <source src="/media/anime-edit.mp4" />
              </video>
            </div>
            <div className="card" style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
              <video width="400" controls style={{ display: 'block', maxWidth: '100%' }}>
                <source src="/media/anime-bg.mp4" />
              </video>
            </div>
          </div>
        </div>

        {/* OST Section */}
        <div style={{ marginTop: '60px', textAlign: 'center' }}>
          <div className="section-header">
            <p className="section-label">Sound</p>
            <h2 className="section-title">🎵 Anime OST</h2>
            <p className="section-desc">Feel the soundtrack of the otaku universe</p>
          </div>
          <div className="glass-card" style={{ display: 'inline-block', padding: '28px 40px' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '14px' }}>
              Now Playing 🎶
            </p>
            <audio controls style={{ filter: 'invert(0.8) hue-rotate(200deg)' }}>
              <source src="/media/anime-ost.mp3" />
            </audio>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="modal-overlay" onClick={() => setLightbox(null)}>
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <img src={lightbox.src} alt={lightbox.label}
              style={{ maxWidth: '90vw', maxHeight: '80vh', borderRadius: 'var(--radius-lg)', objectFit: 'contain' }} />
            <div style={{ textAlign: 'center', color: 'white', marginTop: '12px', fontSize: '15px', fontWeight: 600 }}>
              {lightbox.label}
            </div>
            <button
              onClick={() => setLightbox(null)}
              style={{ position: 'absolute', top: '-16px', right: '-16px', background: 'var(--rose)', border: 'none', color: 'white', width: '32px', height: '32px', borderRadius: '50%', fontSize: '16px', cursor: 'pointer' }}
            >✕</button>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-logo">AnimeLog</div>
        <p>© 2026 AnimeLog</p>
      </footer>
    </div>
  );
}
