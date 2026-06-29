import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function ProductDetail() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const product = state?.product;
  const [qty, setQty] = useState(1);
  const [cartAdded, setCartAdded] = useState(false);
  const token = localStorage.getItem('token');

  if (!product) {
    return (
      <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: '60px', marginBottom: '16px' }}>😵</div>
          <h2>Product not found</h2>
          <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/shop')}>← Back to Shop</button>
        </div>
      </div>
    );
  }

  const handleOrder = () => {
    if (!token) {
      // Show login gate
      navigate('/join');
      return;
    }
    navigate('/order-confirm', { state: { product, qty } });
  };

  return (
    <div className="page">
      <div className="section" style={{ paddingTop: '60px' }}>
        <button className="btn btn-secondary btn-sm" style={{ marginBottom: '32px' }} onClick={() => navigate('/shop')}>
          ← Back to Shop
        </button>

        <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {/* Image */}
          <div style={{ flex: '0 0 auto', width: '420px', maxWidth: '100%' }}>
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--bg-card)', minHeight: '380px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={product.image} alt={product.name}
                style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', display: 'block' }}
                onError={e => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `<span style="font-size:80px">${product.category === 'Weapons' ? '⚔️' : product.category === 'Cosplay' ? '🎭' : product.category === 'Figures' ? '🗿' : product.category === 'Manga' ? '📚' : '✨'}</span>`;
                }}
              />
            </div>
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <span className="genre-badge">{product.series}</span>
              <span style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 'var(--radius-full)', padding: '3px 12px', fontSize: '12px', color: 'var(--text-muted)' }}>{product.category}</span>
            </div>

            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px,3vw,32px)', fontWeight: 700, marginBottom: '10px' }}>
              {product.name}
            </h1>

            <div style={{ color: 'var(--gold)', fontSize: '16px', marginBottom: '16px' }}>
              {'★'.repeat(Math.floor(product.rating))} <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>({product.rating} / 5.0)</span>
            </div>

            <div style={{ fontSize: '38px', fontWeight: 800, background: 'var(--gradient-violet)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '20px' }}>
              ${product.price}
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.8, marginBottom: '28px' }}>
              {product.desc}
            </p>

            {/* Qty selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-secondary)' }}>Quantity:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-full)', padding: '6px 18px' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: '20px', cursor: 'pointer', lineHeight: 1 }}>−</button>
                <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: '20px', cursor: 'pointer', lineHeight: 1 }}>+</button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '28px' }}>
              {/* Place Order — requires login */}
              <button className="btn btn-primary" onClick={handleOrder} style={{ flex: 1, justifyContent: 'center', minWidth: '180px' }}>
                {token ? '🛒 Place Order' : '🔒 Login to Order'}
              </button>

              {/* Add to cart — always allowed */}
              <button
                className={`btn ${cartAdded ? 'btn-secondary' : 'btn-rose'}`}
                onClick={() => { setCartAdded(true); setTimeout(() => setCartAdded(false), 2000); }}
                style={{ flex: 1, justifyContent: 'center', minWidth: '160px' }}
              >
                {cartAdded ? '✅ Added!' : '+ Add to Cart'}
              </button>
            </div>

            {/* Features */}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
              {[
                { icon: '⚡', text: 'Fast shipping — 5-7 working days' },
                { icon: '🔒', text: 'Secure checkout' },
                { icon: '↩️', text: '30-day returns on unopened items' },
                { icon: '🏆', text: 'Premium quality guaranteed' },
              ].map(f => (
                <div key={f.text} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', color: 'var(--text-secondary)', fontSize: '14px' }}>
                  <span>{f.icon}</span> {f.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-logo">AnimeLog Shop</div>
        <p>© 2026 AnimeLog</p>
      </footer>
    </div>
  );
}
