import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ANIME_DATA } from '../data/animeData';
import AnimeModal from '../components/AnimeModal';
const GENRES = ['All', 'Action', 'Fantasy', 'Romance', 'Horror', 'Slice of Life', 'Sci-Fi', 'Sports'];

function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t, i) => (
        <div key={i} className={`toast toast-${t.type}`}>{t.icon} {t.msg}</div>
      ))}
    </div>
  );
}

function PostModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ title: '', content: '', genre: 'Action', imageUrl: '' });
  const [loading, setLoading] = useState(false);
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal animate-slide-up">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 className="modal-title">🖊️ Write a Post</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input className="form-input" placeholder="Give your post a killer title..."
              value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Genre</label>
            <select className="form-input" value={form.genre}
              onChange={e => setForm(p => ({ ...p, genre: e.target.value }))}
              style={{ background: 'var(--bg-card)' }}>
              {GENRES.filter(g => g !== 'All').map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea className="form-input" rows={5} placeholder="Share your thoughts, reviews, theories..."
              value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
              style={{ resize: 'vertical' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Image URL (optional)</label>
            <input className="form-input" placeholder="https://..." value={form.imageUrl}
              onChange={e => setForm(p => ({ ...p, imageUrl: e.target.value }))} />
          </div>
          <button className="btn btn-primary" disabled={loading} onClick={async () => {
            if (!form.title || !form.content) return;
            setLoading(true);
            await onSubmit({ ...form, category: 'Anime' });
            setLoading(false);
            onClose();
          }}>
            {loading ? 'Posting...' : 'Post It 🚀'}
          </button>
        </div>
      </div>
    </div>
  );
}

function LoginGateModal({ onClose }) {
  const navigate = useNavigate();
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal animate-slide-up" style={{ textAlign: 'center', maxWidth: '420px' }}>
        <div style={{ fontSize: '60px', marginBottom: '16px' }}>🛑</div>
        <h2 className="modal-title" style={{ marginBottom: '12px' }}>Hold up, Otaku!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', fontSize: '15px', lineHeight: 1.7 }}>
          You need to <strong style={{ color: 'var(--violet-light)' }}>join the community</strong> first
          before you can share your wisdom with the world! 🌏✨
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => navigate('/join')}>Login / Register</button>
          <button className="btn btn-secondary" onClick={onClose}>Maybe Later</button>
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="post-card">
      <div className="skeleton" style={{ height: '180px' }} />
      <div className="post-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="skeleton" style={{ height: '18px', width: '80%' }} />
        <div className="skeleton" style={{ height: '14px' }} />
        <div className="skeleton" style={{ height: '14px', width: '60%' }} />
      </div>
    </div>
  );
}

export default function Anime() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [genre, setGenre] = useState('All');
  const [search, setSearch] = useState('');
  const [showPost, setShowPost] = useState(false);
  const [showGate, setShowGate] = useState(false);
  const [toasts, setToasts] = useState([]);
  const token = localStorage.getItem('token');
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [animeRatings, setAnimeRatings] = useState({});

  const loadRatings = () => {
    const ratings = {};
    ANIME_DATA.forEach(a => {
      const stored = localStorage.getItem(`anime_rating_${a.id}`);
      if (stored) ratings[a.id] = parseFloat(stored);
    });
    setAnimeRatings(ratings);
  };

  useEffect(() => {
    loadRatings();
    // Continue with getting posts
    axios.get('/api/posts?category=Anime')
      .then(res => { setPosts(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const getRating = (anime) => {
    const stored = animeRatings[anime.id];
    if (stored) return ((anime.imdb + stored) / 2).toFixed(1);
    return anime.imdb.toFixed(1);
  };

  const addToast = (msg, type = 'success', icon = '✅') => {
    const t = { msg, type, icon };
    setToasts(p => [...p, t]);
    setTimeout(() => setToasts(p => p.filter(x => x !== t)), 3000);
  };



  const handleLike = async (id) => {
    const res = await axios.patch(`/api/posts/${id}/like`);
    setPosts(prev => prev.map(p => p._id === id ? res.data : p));
    addToast('Liked! ❤️', 'success', '');
  };

  const handlePost = async (data) => {
    try {
      const res = await axios.post('/api/posts', data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPosts(prev => [res.data, ...prev]);
      addToast('Post published! 🎉', 'success');
    } catch {
      addToast('Failed to post. Try again.', 'error', '❌');
    }
  };

  const filtered = posts.filter(p =>
    (genre === 'All' || p.genre === genre) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.content.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="page">
      <Toast toasts={toasts} />
      {showPost && <PostModal onClose={() => setShowPost(false)} onSubmit={handlePost} />}
      {showGate && <LoginGateModal onClose={() => setShowGate(false)} />}
      {selectedAnime && <AnimeModal anime={selectedAnime} onClose={() => {
        setSelectedAnime(null);
        loadRatings();
      }} />}

      {/* Page Header */}
      <div style={{ background: 'linear-gradient(to bottom, rgba(124,58,237,0.12), transparent)', padding: '60px 40px 40px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p className="section-label">Discover</p>
          <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>🔥 Anime</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '28px' }}>
            Explore posts, reviews & spotlights from the anime world
          </p>
          <button
            className="btn btn-primary"
            onClick={() => token ? setShowPost(true) : setShowGate(true)}
          >
            ✍️ Write a Post
          </button>
        </div>
      </div>


      {/* Anime Catalog Section */}
      <div className="section" style={{ paddingTop: '40px', paddingBottom: '20px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>The GOATed Ones</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Click any series to see info, screenshots, and rate it yourself.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
          {ANIME_DATA.map(anime => (
            <div key={anime.id} onClick={() => setSelectedAnime(anime)}
              style={{ cursor: 'pointer', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border)', transition: 'all 0.3s ease', background: 'var(--bg-card)' }}
              className="card">
              <div style={{ position: 'relative', overflow: 'hidden', height: '240px' }}>
                <img src={anime.cover} alt={anime.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', top: '8px', left: '8px', background: 'rgba(0,0,0,0.75)', borderRadius: 'var(--radius-full)', padding: '3px 10px', fontSize: '10px', fontWeight: 700 }}>
                  {anime.status}
                </div>
              </div>
              <div style={{ padding: '12px 14px' }}>
                <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>{anime.name}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ color: 'var(--gold)', fontSize: '14px' }}>★</span>
                    <span style={{ fontWeight: 700, fontSize: '14px' }}>{getRating(anime)}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginLeft: '2px' }}>/10</span>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{anime.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" style={{ margin: '20px 0' }} />

      {/* Content */}
      <div className="section" style={{ paddingTop: '20px' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '24px' }}>Community Posts</h2>

        {/* Filters */}
        <div className="filter-bar">
          {GENRES.map(g => (
            <button key={g} className={`filter-pill ${genre === g ? 'active' : ''}`}
              onClick={() => setGenre(g)}>{g}</button>
          ))}
          <div className="search-wrap" style={{ marginLeft: 'auto' }}>
            <span className="search-icon">🔍</span>
            <input className="search-input" placeholder="Search posts..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {/* Posts */}
        {loading ? (
          <div className="post-grid">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '60px', marginBottom: '16px' }}>📭</div>
            <h3 style={{ marginBottom: '8px' }}>No posts yet</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Be the first to drop some anime knowledge!
            </p>
          </div>
        ) : (
          <div className="post-grid">
            {filtered.map(post => (
              <div key={post._id} className="post-card">
                {post.imageUrl && <img src={post.imageUrl} alt={post.title} className="post-card-img" />}
                <div className="post-card-body">
                  <div className="post-card-title">{post.title}</div>
                  <div className="post-card-excerpt">{post.content.slice(0, 120)}...</div>
                  <div className="post-card-meta">
                    <span className="genre-badge">{post.genre}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      By: {post.author?.username || 'Anon'}
                    </span>
                  </div>
                  <div style={{ marginTop: '12px' }}>
                    <button className="like-btn" onClick={() => handleLike(post._id)}>
                      ❤️ {post.likes}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="footer">
        <div className="footer-logo">AnimeLog</div>
        <p>© 2026 AnimeLog — Built with ❤️</p>
      </footer>
    </div>
  );
}
