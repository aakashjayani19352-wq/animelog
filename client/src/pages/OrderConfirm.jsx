import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const CATEGORY_MESSAGES = {
  Weapons: {
    emoji: '⚔️',
    msg: "Your mythic weapon has begun its legendary journey! Clear some space on your wall, warrior — this blade will be at your doorstep before your next training arc is done.",
  },
  Cosplay: {
    emoji: '🎭',
    msg: "Your transformation is incoming! Get your full-length mirror ready — because when this outfit arrives, you won't be you anymore. You'll be legendary.",
  },
  Figures: {
    emoji: '🗿',
    msg: "Your new shrine centrepiece is on its way! Clear the shelf, dust it off, and prep the display case — a legend is about to take their rightful place in your collection.",
  },
  Apparel: {
    emoji: '👕',
    msg: "Your drip upgrade is locked in and shipping! The fit is coming, the vibe is secured — get ready for people to ask 'where'd you get that?' everywhere you go.",
  },
  Accessories: {
    emoji: '📿',
    msg: "Your iconic piece is on the move! The final touch to your otaku identity is almost home — because true fans live the aesthetic, not just watch it.",
  },
};

export default function OrderConfirm() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const product = state?.product;
  const cart = state?.cart;
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  const category = product?.category || 'Weapons';
  const msg = CATEGORY_MESSAGES[category] || CATEGORY_MESSAGES.Weapons;

  // Generate order number
  const orderNum = `AL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  return (
    <div className="order-success-page">
      <div className="order-success-card" style={{
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}>
        {/* Confetti dots */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, overflow: 'hidden', height: '6px', borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0', background: 'var(--gradient-violet)' }} />

        <div className="order-success-icon">{msg.emoji}</div>

        <div className="order-success-title">Order Placed!</div>

        <p className="order-success-msg">
          {msg.msg}
        </p>

        {/* Order card */}
        <div style={{
          background: 'rgba(124,58,237,0.08)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '20px',
          marginBottom: '28px',
          textAlign: 'left',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Order ID</span>
            <span style={{ fontWeight: 700, color: 'var(--violet-light)', fontFamily: 'monospace' }}>{orderNum}</span>
          </div>

          {(cart || (product ? [{ product, qty: state?.qty || 1 }] : [])).map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>
                {item.product?.name} ×{item.qty}
              </span>
              <span style={{ fontWeight: 600 }}>${(item.product?.price * item.qty).toFixed(2)}</span>
            </div>
          ))}

          <div style={{ borderTop: '1px solid var(--border)', marginTop: '12px', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '16px' }}>
            <span>Total</span>
            <span style={{ background: 'var(--gradient-violet)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ${cart
                ? cart.reduce((s, i) => s + i.product.price * i.qty, 0).toFixed(2)
                : ((product?.price || 0) * (state?.qty || 1)).toFixed(2)
              }
            </span>
          </div>

          <div style={{ marginTop: '14px', display: 'flex', gap: '8px', justifyContent: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
            <span>📧 Confirmation sent</span>
            <span>·</span>
            <span>📦 Estimated: 5-7 days</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/shop')}>
            Continue Shopping 🛒
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
