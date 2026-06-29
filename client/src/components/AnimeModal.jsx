import { useState } from 'react';

// ── Star rating component ──
export function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display:'flex', gap:'3px', cursor:'pointer' }}>
      {[1,2,3,4,5,6,7,8,9,10].map(n => (
        <span key={n}
          style={{ fontSize:'18px', color: n<=(hover||value)?'var(--gold)':'rgba(255,255,255,0.2)', transition:'color 0.1s' }}
          onMouseEnter={()=>setHover(n)}
          onMouseLeave={()=>setHover(0)}
          onClick={()=>onChange(n)}>★</span>
      ))}
    </div>
  );
}

// ── Anime Detail Modal ──
export default function AnimeModal({ anime, onClose }) {
  const [imgIdx, setImgIdx] = useState(0);
  // get user-stored rating or default to imdb
  const storageKey = `anime_rating_${anime.id}`;
  const stored = parseFloat(localStorage.getItem(storageKey)) || null;
  const [userRating, setUserRating] = useState(stored);
  const [displayRating, setDisplayRating] = useState(stored ? ((anime.imdb + stored) / 2).toFixed(1) : anime.imdb.toFixed(1));
  const [ratingMsg, setRatingMsg] = useState('');

  const handleRate = (n) => {
    setUserRating(n);
    localStorage.setItem(storageKey, n);
    const combined = ((anime.imdb + n) / 2).toFixed(1);
    setDisplayRating(combined);
    setRatingMsg(`You rated this ${n}/10 ⭐`);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal animate-slide-up" style={{ maxWidth:'780px', padding:0, overflow:'hidden' }}>
        {/* Banner */}
        <div style={{ position:'relative', height:'220px', background:'var(--bg-base)', overflow:'hidden' }}>
          <img src={anime.screenshots[imgIdx]} alt={anime.name}
            style={{ width:'100%', height:'100%', objectFit:'cover', opacity:0.7 }}
            onError={e=>e.target.style.opacity=0} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, transparent 30%, var(--bg-card) 100%)' }} />
          {/* Screenshot nav */}
          <div style={{ position:'absolute', bottom:'12px', left:'50%', transform:'translateX(-50%)', display:'flex', gap:'6px' }}>
            {anime.screenshots.map((_,i)=>(
              <button key={i} onClick={()=>setImgIdx(i)} style={{ width:8, height:8, borderRadius:'50%', border:'none', background:i===imgIdx?'var(--violet)':'rgba(255,255,255,0.4)', cursor:'pointer', padding:0 }} />
            ))}
          </div>
          <button className="modal-close" onClick={onClose} style={{ position:'absolute', top:'12px', right:'12px' }}>✕</button>
        </div>

        <div style={{ padding:'24px 28px' }}>
          {/* Header */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'12px', marginBottom:'16px' }}>
            <div>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'26px', marginBottom:'6px' }}>{anime.emoji} {anime.name}</h2>
              <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
                {anime.genre.map(g=><span key={g} className="genre-badge" style={{ fontSize:'11px' }}>{g}</span>)}
              </div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'32px', fontWeight:700, background:'var(--gradient-violet)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{displayRating}</div>
              <div style={{ fontSize:'11px', color:'var(--text-muted)' }}>AnimeLog Rating</div>
              <div style={{ fontSize:'11px', color:'var(--text-muted)', marginTop:'2px' }}>IMDb: {anime.imdb} · MAL: {anime.mal}</div>
            </div>
          </div>

          {/* Info row */}
          <div style={{ display:'flex', gap:'20px', flexWrap:'wrap', marginBottom:'16px' }}>
            {[{l:'Studio',v:anime.studio},{l:'Episodes',v:anime.episodes},{l:'Status',v:anime.status},{l:'Year',v:anime.year}].map(({l,v})=>(
              <div key={l} style={{ background:'rgba(255,255,255,0.04)', border:'1px solid var(--border)', borderRadius:'var(--radius-md)', padding:'8px 16px', minWidth:'100px' }}>
                <div style={{ fontSize:'11px', color:'var(--text-muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:'1px' }}>{l}</div>
                <div style={{ fontSize:'13px', fontWeight:600, marginTop:'3px' }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Synopsis */}
          <p style={{ color:'var(--text-secondary)', fontSize:'14px', lineHeight:1.8, marginBottom:'20px' }}>{anime.synopsis}</p>

          {/* Rate it */}
          <div style={{ background:'rgba(124,58,237,0.08)', border:'1px solid var(--border)', borderRadius:'var(--radius-md)', padding:'16px 20px' }}>
            <p style={{ fontWeight:600, fontSize:'14px', marginBottom:'10px' }}>
              {userRating ? `Your Rating: ${userRating}/10` : 'Rate this anime:'}
            </p>
            <StarRating value={userRating || 0} onChange={handleRate} />
            {ratingMsg && <p style={{ fontSize:'13px', color:'var(--green)', marginTop:'8px' }}>{ratingMsg}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
