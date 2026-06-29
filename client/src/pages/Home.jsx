import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import axios from 'axios';

import { ANIME_DATA } from '../data/animeData';

const UPCOMING_ANIME = [
  { title: 'One Piece – Egghead Arc', studio: 'Toei Animation', expected: 'Ongoing 2026', img: 'https://cdn.myanimelist.net/images/anime/1293/135380.jpg', desc: 'Luffy and crew reach Egghead Island — the island of the future — and encounter Dr. Vegapunk.' },
  { title: 'Demon Slayer Season 4', studio: 'ufotable', expected: '2026', img: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg', desc: 'The Infinity Castle Arc begins. Things are about to get absolutely insane.' },
  { title: 'Jujutsu Kaisen Season 3', studio: 'MAPPA', expected: '2026', img: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg', desc: 'The Culling Game arc. Massive battles. Revelations. Everything changes.' },
  { title: 'Bleach TYBW – Part 4', studio: 'Pierrot', expected: '2026', img: 'https://cdn.myanimelist.net/images/anime/3/40451.jpg', desc: "The final clash of the Thousand-Year Blood War. Ichigo's greatest battle awaits." },
  { title: 'My Hero Academia – Final Arc', studio: 'Bones', expected: '2026', img: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg', desc: 'The war is over. Now the true final battle between Deku and All For One begins.' },
  { title: 'Chainsaw Man Season 2', studio: 'MAPPA', expected: '2026–2027', img: 'https://cdn.myanimelist.net/images/anime/1806/126216.jpg', desc: "Academy Arc. Denji's new life in school. Fujimoto's madness continues." },
];

const TRENDING_POSTS = [
  { title: 'Gear 5 Luffy vs. Kizaru — The Most Insane Fight in One Piece History?', author: 'PirateKingFan', genre: 'One Piece', likes: 847, content: "The Egghead Arc fight scenes have completely rewritten what Toei is capable of. The Gear 5 sequences hit differently in motion — the rubber animation style is something we've never seen before in any anime. Oda and Toei outdid themselves.", img: 'https://cdn.myanimelist.net/images/anime/4/19644l.jpg' },
  { title: 'Why the Mugen Train Arc is Still the Best Animated Fight in Anime History', author: 'FlameHashira', genre: 'Demon Slayer', likes: 1203, content: "Rengoku vs. Akaza. I have watched this fight at least 40 times. ufotable's animation quality for this sequence is something that was simply not thought possible. Every frame is a painting. Every cut is deliberate. This is peak anime.", img: 'https://cdn.myanimelist.net/images/anime/4/19644l.jpg' },
  { title: 'AOT Ending — 3 Years Later, Here Is Why It Was Perfect', author: 'TitanInsideWalls', genre: 'Attack on Titan', likes: 2145, content: "People are still arguing about it and honestly, that's exactly what Hajime Isayama wanted. The ending wasn't about satisfying everyone. It was about asking whether a cycle of hate and violence can ever truly end. And the answer is deeply, painfully human.", img: 'https://cdn.myanimelist.net/images/anime/4/19644l.jpg' },
  { title: 'Gojo vs. Sukuna: The Episode That Broke The Internet', author: 'SixEyesFan', genre: 'Jujutsu Kaisen', likes: 3891, content: "Episode 18 of Season 2. MAPPA didn't just animate a fight — they animated a philosophy. Two characters who define the ceiling of power in their world, going absolutely all-out. The internet didn't recover for weeks. We still haven't.", img: 'https://cdn.myanimelist.net/images/anime/4/19644l.jpg' },
  { title: 'Is Hunter x Hunter the Most Underrated Anime of All Time?', author: 'CrimsonEyeKurapika', genre: 'Hunter x Hunter', likes: 956, content: "I keep recommending HxH to people and they keep sleeping on it. The Chimera Ant Arc alone is more sophisticated storytelling than most series manage across their entire run. Togashi writes layers that you only notice on your third rewatch.", img: 'https://cdn.myanimelist.net/images/anime/4/19644l.jpg' },
  { title: 'Death Note Episode 25 — The Greatest Plot Twist in Anime', author: 'LawsOfKira', genre: 'Death Note', likes: 1567, content: "You know the one. If you've seen it, you know. If you haven't — stop reading this and go watch Death Note right now. It completely redefined what I thought an anime could do narratively. Ohba is a genius.", img: 'https://cdn.myanimelist.net/images/anime/4/19644l.jpg' },
];

function AnimatedCounter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let n = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
      n += step;
      if (n >= target) { setCount(target); clearInterval(t); }
      else setCount(n);
    }, 25);
    return () => clearInterval(t);
  }, [target]);
  return <>{count.toLocaleString()}{suffix}</>;
}

// ── Star rating component ──
import AnimeModal from '../components/AnimeModal';

// ── Anime Detail Modal ──


export default function Home() {
  const navigate = useNavigate();
  const [recentPosts, setRecentPosts] = useState([]);
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [animeRatings, setAnimeRatings] = useState({});

  useEffect(() => {
    axios.get('/api/posts').then(res => setRecentPosts(res.data.slice(0,3))).catch(()=>{});
    // Load stored ratings
    const ratings = {};
    ANIME_DATA.forEach(a => {
      const stored = localStorage.getItem(`anime_rating_${a.id}`);
      if (stored) ratings[a.id] = parseFloat(stored);
    });
    setAnimeRatings(ratings);
  }, []);

  const getRating = (anime) => {
    const stored = animeRatings[anime.id];
    if (stored) return ((anime.imdb + stored) / 2).toFixed(1);
    return anime.imdb.toFixed(1);
  };

  return (
    <>
      {selectedAnime && <AnimeModal anime={selectedAnime} onClose={()=>{
        setSelectedAnime(null);
        // Refresh ratings
        const ratings = {};
        ANIME_DATA.forEach(a=>{
          const s=localStorage.getItem(`anime_rating_${a.id}`);
          if(s) ratings[a.id]=parseFloat(s);
        });
        setAnimeRatings(ratings);
      }} />}

      {/* ═══════ HERO ═══════ */}
      <section className="hero">
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="/media/anime-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
        <div className="hero-content animate-fade-in">
          <span className="hero-eyebrow">🎌 The Ultimate Otaku Hub</span>
          <h1 className="hero-title">
            Where <span className="gradient-text">Frames</span> Breathe<br/>
            & <em>Panels</em> Tell Stories
          </h1>
          <p className="hero-subtitle">
            Deep-dive into Anime & Manga. Watch trailers, rate series, shop merch,
            read trending posts, and vibe with the community in real-time.
          </p>
          <div className="hero-actions">
            <Link to="/anime" className="btn btn-primary">🔥 Explore Anime</Link>
            <Link to="/shop" className="btn btn-secondary">🛒 Shop Merch</Link>
          </div>
        </div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section style={{ padding:'56px 40px', background:'var(--bg-card)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="stats-row">
          {[{n:10000,l:'Anime Titles'},{n:50000,l:'Otaku Members'},{n:5000,l:'Manga Series'},{n:200,l:'Merch Items'},{n:8,l:'Chat Rooms',s:''}].map(s=>(
            <div key={s.l} className="stat-card">
              <div className="stat-number"><AnimatedCounter target={s.n} suffix={s.s??'+'} /></div>
              <div className="stat-label">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ GOATED ANIME (with info + rating) ═══════ */}
      <section className="section">
        <div className="section-header">
          <p className="section-label">The GOATed Ones</p>
          <h2 className="section-title">Top Anime of All Time</h2>
          <p className="section-desc">Click any series to see info, screenshots, and rate it yourself</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(180px, 1fr))', gap:'20px' }}>
          {ANIME_DATA.map(anime => (
            <div key={anime.id}
              onClick={()=>setSelectedAnime(anime)}
              style={{ cursor:'pointer', borderRadius:'var(--radius-lg)', overflow:'hidden', border:'1px solid var(--border)', transition:'all 0.3s ease', background:'var(--bg-card)' }}
              className="card">
              {/* Cover */}
              <div style={{ position:'relative', overflow:'hidden', height:'240px' }}>
                <img src={anime.cover} alt={anime.name}
                  style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.4s ease' }}
                  onMouseEnter={e=>e.target.style.transform='scale(1.06)'}
                  onMouseLeave={e=>e.target.style.transform='scale(1)'}
                  onError={e=>{e.target.style.display='none';e.target.parentElement.style.background='var(--bg-base)';e.target.parentElement.innerHTML=`<div style="height:240px;display:flex;align-items:center;justify-content:center;font-size:60px">${anime.emoji}</div>`;}}
                />
                {/* Status badge */}
                <div style={{ position:'absolute', top:'8px', left:'8px', background:'rgba(0,0,0,0.75)', borderRadius:'var(--radius-full)', padding:'3px 10px', fontSize:'10px', fontWeight:700 }}>
                  {anime.status}
                </div>
              </div>
              {/* Info */}
              <div style={{ padding:'12px 14px' }}>
                <div style={{ fontWeight:700, fontSize:'14px', marginBottom:'4px' }}>{anime.name}</div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'4px' }}>
                    <span style={{ color:'var(--gold)', fontSize:'14px' }}>★</span>
                    <span style={{ fontWeight:700, fontSize:'14px' }}>{getRating(anime)}</span>
                    <span style={{ fontSize:'10px', color:'var(--text-muted)', marginLeft:'2px' }}>/10</span>
                  </div>
                  <span style={{ fontSize:'11px', color:'var(--text-muted)' }}>{anime.year}</span>
                </div>
                <div style={{ fontSize:'10px', color:'var(--violet-light)', marginTop:'4px', fontWeight:600 }}>
                  {animeRatings[anime.id] ? '★ You rated this' : 'Click to rate →'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ═══════ UPCOMING ANIME ═══════ */}
      <section className="section">
        <div className="section-header">
          <p className="section-label">Coming Soon</p>
          <h2 className="section-title">🚀 Upcoming Anime 2026</h2>
          <p className="section-desc">The most anticipated releases hitting your screen soon</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:'20px' }}>
          {UPCOMING_ANIME.map(u=>(
            <div key={u.title} className="card" style={{ display:'flex', gap:'16px', padding:'16px', alignItems:'center' }}>
              <div style={{ width:70, height:95, borderRadius:'var(--radius-md)', overflow:'hidden', flexShrink:0, background:'var(--bg-base)' }}>
                <img src={u.img} alt={u.title} style={{ width:'100%', height:'100%', objectFit:'cover' }}
                  onError={e=>{e.target.style.display='none';}} />
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:'14px', marginBottom:'4px', lineHeight:1.3 }}>{u.title}</div>
                <div style={{ fontSize:'12px', color:'var(--violet-light)', fontWeight:600, marginBottom:'6px' }}>{u.studio} · {u.expected}</div>
                <div style={{ fontSize:'12px', color:'var(--text-secondary)', lineHeight:1.5 }}>{u.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ═══════ TRENDING POSTS ═══════ */}
      <section className="section">
        <div className="section-header">
          <p className="section-label">🔥 Trending</p>
          <h2 className="section-title">Hot Takes & Community Posts</h2>
          <p className="section-desc">Top discussions from across anime Twitter, Reddit & community forums</p>
        </div>

        <div className="post-grid">
          {TRENDING_POSTS.map((post,i)=>(
            <div key={i} className="post-card">
              {post.img && (
                <div style={{ height:'160px', overflow:'hidden' }}>
                  <img src={post.img} alt={post.title} className="post-card-img"
                    onError={e=>e.target.style.display='none'} />
                </div>
              )}
              <div className="post-card-body">
                <div className="post-card-title" style={{ fontSize:'14px' }}>{post.title}</div>
                <div className="post-card-excerpt">{post.content.slice(0,130)}...</div>
                <div className="post-card-meta">
                  <span className="genre-badge">{post.genre}</span>
                  <span style={{ color:'var(--rose-light)', fontSize:'12px', fontWeight:600 }}>❤️ {post.likes.toLocaleString()}</span>
                </div>
                <div style={{ fontSize:'11px', color:'var(--text-muted)', marginTop:'6px' }}>By {post.author}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign:'center', marginTop:'32px' }}>
          <Link to="/anime" className="btn btn-secondary">See All Community Posts →</Link>
        </div>
      </section>

      <div className="divider" />

      {/* ═══════ CTA ═══════ */}
      <section style={{ padding:'80px 40px', textAlign:'center', background:'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(225,29,72,0.06))' }}>
        <p className="section-label">Ready to join?</p>
        <h2 className="section-title" style={{ marginBottom:'16px' }}>Join the Otaku Revolution 🎌</h2>
        <p style={{ color:'var(--text-secondary)', marginBottom:'32px', fontSize:'15px', maxWidth:'500px', margin:'0 auto 32px' }}>
          Pick your character avatar, rate your favourite anime, shop exclusive merch,
          and vibe with thousands of fans in live chat rooms.
        </p>
        <div style={{ display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/join" className="btn btn-primary">Create Account ✨</Link>
          <Link to="/chat" className="btn btn-secondary">Enter Chat Rooms 💬</Link>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="footer">
        <div className="footer-logo">AnimeLog</div>
        <div style={{ display:'flex', justifyContent:'center', gap:'32px', flexWrap:'wrap', margin:'16px 0', fontSize:'14px' }}>
          <Link to="/anime" style={{ color:'var(--text-muted)' }}>Anime</Link>
          <Link to="/manga" style={{ color:'var(--text-muted)' }}>Manga</Link>
          <Link to="/shop" style={{ color:'var(--text-muted)' }}>Shop</Link>
          <Link to="/chat" style={{ color:'var(--text-muted)' }}>Chat</Link>
          <Link to="/gallery" style={{ color:'var(--text-muted)' }}>Gallery</Link>
        </div>
        <p>Built with ❤️ using React, Node.js & MongoDB</p>
        <p style={{ marginTop:'6px' }}>© 2026 AnimeLog — All rights reserved</p>
      </footer>
    </>
  );
}
