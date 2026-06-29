import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GENRE_OPTIONS = ['Action', 'Fantasy', 'Romance', 'Horror', 'Slice of Life', 'Sci-Fi'];

export default function Join() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', password: '', interest: 'Anime', genres: [] });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleGenre = genre => {
    setForm(p => ({
      ...p,
      genres: p.genres.includes(genre) ? p.genres.filter(g => g !== genre) : [...p.genres, genre]
    }));
  };

  const handleSubmit = async () => {
    setError(''); setMessage(''); setLoading(true);
    try {
      const url = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const payload = mode === 'register'
        ? { username: form.username, email: form.email, password: form.password, interest: form.interest, genres: form.genres }
        : { email: form.email, password: form.password };
      const res = await axios.post(url, payload);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      setMessage(`🎉 Welcome${mode === 'login' ? ' back' : ''}, ${res.data.username}! Taking you home...`);
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'stretch',
      background: 'var(--bg-base)',
    }}>
      {/* Left panel — art side */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #0f0818 0%, #1a0533 50%, #12021e 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative glow orbs */}
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.3), transparent)', filter: 'blur(40px)' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '180px', height: '180px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(225,29,72,0.3), transparent)', filter: 'blur(40px)' }} />

        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 700, background: 'var(--gradient-violet)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '16px' }}>
            AnimeLog
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.8, maxWidth: '320px' }}>
            Where every frame tells a story.<br />
            Join thousands of anime and manga fans in the ultimate otaku community.
          </p>

          <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { emoji: '🎭', text: 'Choose your character avatar' },
              { emoji: '🛒', text: 'Shop exclusive anime merch' },
              { emoji: '💬', text: 'Chat in real-time community rooms' },
              { emoji: '📝', text: 'Write posts & reviews' },
            ].map(f => (
              <div key={f.text} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 20px', background: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                <span style={{ fontSize: '20px' }}>{f.emoji}</span>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{
        width: '480px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 40px',
        background: 'var(--bg-card)',
        borderLeft: '1px solid var(--border)',
      }}>
        <div style={{ width: '100%', maxWidth: '360px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', marginBottom: '6px' }}>
            {mode === 'login' ? 'Welcome back 👋' : 'Join the Club 🎌'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px' }}>
            {mode === 'login' ? 'Your community is waiting.' : 'Create your otaku identity.'}
          </p>

          {/* Mode toggle */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-md)', padding: '4px', marginBottom: '28px' }}>
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); setMessage(''); }}
                style={{
                  flex: 1, padding: '9px', border: 'none', borderRadius: 'calc(var(--radius-md) - 2px)',
                  background: mode === m ? 'var(--violet)' : 'transparent',
                  color: mode === m ? 'white' : 'var(--text-secondary)',
                  fontWeight: 600, fontSize: '14px', cursor: 'pointer',
                  transition: 'var(--transition)',
                  fontFamily: 'var(--font-ui)',
                }}>
                {m === 'login' ? 'Login' : 'Register'}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label">Username</label>
                <input className="form-input" name="username" placeholder="YourOtakuName"
                  value={form.username} onChange={handleChange} />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" name="email" type="email" placeholder="you@animefan.com"
                value={form.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" name="password" type="password" placeholder="••••••••"
                value={form.password} onChange={handleChange} />
            </div>

            {mode === 'register' && (
              <>
                <div className="form-group">
                  <label className="form-label">I'm more into</label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {['Anime', 'Manga', 'Both'].map(opt => (
                      <label key={opt} style={{
                        flex: 1, padding: '9px', textAlign: 'center',
                        border: `1px solid ${form.interest === opt ? 'var(--violet)' : 'var(--border)'}`,
                        background: form.interest === opt ? 'rgba(124,58,237,0.15)' : 'transparent',
                        borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                        color: form.interest === opt ? 'var(--violet-light)' : 'var(--text-secondary)',
                        transition: 'var(--transition)',
                      }}>
                        <input type="radio" name="interest" value={opt}
                          checked={form.interest === opt} onChange={handleChange}
                          style={{ display: 'none' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Favourite Genres</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {GENRE_OPTIONS.map(g => (
                      <button key={g} type="button"
                        onClick={() => handleGenre(g)}
                        className={`filter-pill ${form.genres.includes(g) ? 'active' : ''}`}
                        style={{ fontSize: '12px', padding: '5px 12px' }}>
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {error && <p style={{ color: 'var(--rose-light)', fontSize: '13px', background: 'rgba(225,29,72,0.08)', padding: '10px 14px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(225,29,72,0.2)' }}>{error}</p>}
            {message && <p style={{ color: '#6ee7b7', fontSize: '13px', background: 'rgba(16,185,129,0.08)', padding: '10px 14px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16,185,129,0.2)' }}>{message}</p>}

            <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}
              style={{ width: '100%', justifyContent: 'center', marginTop: '4px' }}>
              {loading ? '...' : mode === 'login' ? 'Login 🚀' : 'Create Account ✨'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
