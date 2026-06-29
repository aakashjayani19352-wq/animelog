import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GENRES = ['All', 'Action', 'Adventure', 'Drama', 'Fantasy', 'Romance', 'Horror', 'Comedy'];

function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t, i) => (
        <div key={i} className={`toast toast-${t.type}`}>{t.icon} {t.msg}</div>
      ))}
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
          before you can share your manga wisdom with the world! 📖✨
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => navigate('/join')}>Login / Register</button>
          <button className="btn btn-secondary" onClick={onClose}>Maybe Later</button>
        </div>
      </div>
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
          <h2 className="modal-title">📖 Write a Manga Post</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input className="form-input" placeholder="Your manga review title..."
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
            <textarea className="form-input" rows={5} placeholder="Share your manga recommendations, reviews..."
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
            await onSubmit({ ...form, category: 'Manga' });
            setLoading(false);
            onClose();
          }}>
            {loading ? 'Posting...' : 'Post It 📚'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Manga() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [genre, setGenre] = useState('All');
  const [search, setSearch] = useState('');
  const [showPost, setShowPost] = useState(false);
  const [showGate, setShowGate] = useState(false);
  const [toasts, setToasts] = useState([]);
  const token = localStorage.getItem('token');

  const addToast = (msg, type = 'success', icon = '✅') => {
    const t = { msg, type, icon };
    setToasts(p => [...p, t]);
    setTimeout(() => setToasts(p => p.filter(x => x !== t)), 3000);
  };

  const DEFAULT_MANGA_POSTS = [
    {
      _id: 'm1',
      title: 'Berserk – The Golden Age Arc is a Masterpiece',
      content: 'No manga has ever captured the feeling of camaraderie, ambition, and utter betrayal quite like Berserk. Miura\'s intricate artwork elevates the brutal narrative into something profoundly beautiful. A must-read for any dark fantasy fan.',
      genre: 'Action',
      author: { username: 'GutsFan99' },
      imageUrl: 'https://cdn.myanimelist.net/images/manga/1/157897l.jpg'
    },
    {
      _id: 'm2',
      title: 'Why Kagurabachi is Breaking the Internet',
      content: 'Is it a meme? Yes. Is it actually good? Also yes. The paneling in Kagurabachi is incredibly cinematic, and the sword action sequences are top-tier. Honestly living up to the hype right now.',
      genre: 'Action',
      author: { username: 'SwordWeeb' },
      imageUrl: 'https://cdn.myanimelist.net/images/manga/1/290130.jpg'
    },
    {
      _id: 'm3',
      title: 'Oyasumi Punpun broke me',
      content: 'I don\'t think I have ever read anything as psychologically devastating as Punpun. Inio Asano\'s art is incredibly detailed and expressive, making the descent into depression feel almost too real. Reader discretion is advised.',
      genre: 'Drama',
      author: { username: 'SadOtaku' },
      imageUrl: 'https://cdn.myanimelist.net/images/manga/3/266534.jpg'
    },
    {
      _id: 'm4',
      title: 'Vagabond\'s Art is Unmatched',
      content: 'Takehiko Inoue uses a brush to ink Vagabond, and the result is arguably the most beautiful manga ever drawn. The way he captures movement, emotion, and philosophical growth in Miyamoto Musashi is staggering.',
      genre: 'Adventure',
      author: { username: 'RoninScribe' },
      imageUrl: 'https://cdn.myanimelist.net/images/manga/1/259070l.jpg'
    }
  ];

  useEffect(() => {
    axios.get('/api/posts?category=Manga')
      .then(res => {
        // Merge DB posts with our default showcase posts
        setPosts([...res.data, ...DEFAULT_MANGA_POSTS]);
        setLoading(false);
      })
      .catch(() => {
        setPosts(DEFAULT_MANGA_POSTS);
        setLoading(false);
      });
  }, []);

  const handlePost = async (data) => {
    try {
      const res = await axios.post('/api/posts', data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPosts(prev => [res.data, ...prev]);
      addToast('Manga post published! 📚', 'success');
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

      <div style={{ background: 'linear-gradient(to bottom, rgba(225,29,72,0.08), transparent)', padding: '60px 40px 40px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p className="section-label">Explore</p>
          <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>📖 Manga Hub</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '28px' }}>
            The foundation of anime culture — panels, stories, and worlds that transcend pages
          </p>
          <button
            className="btn btn-primary"
            onClick={() => token ? setShowPost(true) : setShowGate(true)}
          >
            ✍️ Write a Post
          </button>
        </div>
      </div>

      <div className="section" style={{ paddingTop: '40px' }}>
        <div className="filter-bar">
          {GENRES.map(g => (
            <button key={g} className={`filter-pill ${genre === g ? 'active' : ''}`}
              onClick={() => setGenre(g)}>{g}</button>
          ))}
          <div className="search-wrap" style={{ marginLeft: 'auto' }}>
            <span className="search-icon">🔍</span>
            <input className="search-input" placeholder="Search manga posts..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {loading ? (
          <div className="post-grid">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="post-card">
                <div className="skeleton" style={{ height: '180px' }} />
                <div className="post-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div className="skeleton" style={{ height: '18px', width: '80%' }} />
                  <div className="skeleton" style={{ height: '14px' }} />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '60px', marginBottom: '16px' }}>📭</div>
            <h3 style={{ marginBottom: '8px' }}>No manga posts yet</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Be the legend who starts the conversation!</p>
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
