import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// ===== CHARACTER DATA =====
const CHARACTER_MESSAGES = {
  // One Piece
  'Luffy':    "Luffy fan? You live freely, laugh loudly, and somehow make everyone want to follow you. You probably don't realize just how magnetic your energy is — but everyone around you does. ☀️",
  'Zoro':     "Ah, a Zoro fan. Must be someone who believes strength is built in silence — loyal to the bone, with a goal so insane even the world thinks you're lost. You're not. You're just sharpening. ⚔️",
  'Nami':     "Nami fan. Clever, resourceful, and always three steps ahead. You know the value of things — including yourself. You've survived your fair share of storms and came out richer every time. 🗺️",
  'Sanji':    "A Sanji fan. Passionate, devoted, and you'll go to impossible lengths for the people you love. Also, you probably have incredible taste — in food, style, and people. 🔥",
  'Robin':    "Robin fan — you've survived things that should've broken you, yet here you are, brilliant and unbothered. The most unshakeable people often have the deepest roots. 🌸",
  'Ace':      "Ace fan... you carry fire wherever you go. Warm, fierce, and the kind of person who makes others feel safe just by being there. This one hits different. 🔥",
  'Law':      "Law fan. Strategic, cool, and lowkey the most prepared person in any room. You act detached but you care deeply — you just choose who gets to see that side of you. 💙",
  'Shanks':   "Shanks fan. You don't say much — you don't need to. When you walk into a room, people know. Respect is earned, not demanded. And you never demand it. ⚓",
  // Naruto
  'Naruto':   "A Naruto fan, huh? Never giving up even when the whole world writes you off. You've got the kind of heart that turns loneliness into legacy. The loudest people are often carrying the most. 🍥",
  'Sasuke':   "Sasuke fan. Driven, focused, and sometimes misunderstood. You carry your past like armor. One day you'll realize you don't need to carry it alone — and that's the real power-up. ⚡",
  'Kakashi':  "Kakashi fan. Calm under pressure, always showing up late but never without reason. You've seen things — but you protect others from having to. Quietly the most reliable person around. 📚",
  'Itachi':   "Itachi fan. You sacrifice in silence so others never feel the weight of what you carry. The most misunderstood people often have the biggest hearts. History will do you justice. 🌙",
  'Hinata':   "Hinata fan. Quiet strength — the kind that takes real guts. You show up for people before they even ask, and your loyalty is the kind others only dream of having. 💜",
  'Gaara':    "Gaara fan. You know what it's like to feel like an outsider — and you chose to protect others anyway. That choice says everything about who you've become. 🏺",
  // AOT
  'Levi':     "Levi fan. Efficient. Ruthless on the outside, but carrying weight no one else can see. You lead through action, not words — and the results always speak for themselves. 💪",
  'Eren':     "An Eren fan. Passionate to the point of obsession. You believe in freedom above everything — and you'll cross every line to get there. Let's just hope it's worth it. 🔑",
  'Mikasa':   "Mikasa fan. You love fiercely and protect even fiercer. Your loyalty is rare — almost terrifying in the best way. The people in your circle are genuinely lucky to have you. ⚔️",
  'Armin':    "Armin fan. The strategist, the dreamer, the one who sees solutions where others see walls. Brains will always outlast brawn — and you're living proof of that. 🗺️",
  // Demon Slayer
  'Tanjiro':  "Tanjiro fan. You lead with kindness first, always. Even when it's hardest. You see the humanity in everyone — and that's not weakness, that's your real strength. It's rare. 🌊",
  'Rengoku':  "RENGOKU FAN?! Then you already know — SET YOUR HEART ABLAZE! 🔥 You're the type who shows up with 100% energy, every single time. No half measures. Ever.",
  'Zenitsu':  "Zenitsu fan — the most underrated pick. You might doubt yourself constantly, but when it truly matters? You come through in ways that shock even yourself. The comeback is always in you. ⚡",
  'Inosuke':  "Inosuke fan. You're raw, feral, and absolutely unhinged in the best possible way. But underneath all that chaos? You care. You just refuse to admit it. 🐗",
  // Death Note
  'Light':    "Death Note's Light Yagami. You think 10 steps ahead. You believe you could fix what's broken — and maybe you're right. Just be careful the god complex doesn't become the whole story. 📓",
  'L':        "L fan. Brilliant, unconventional, and operating on a completely different wavelength. Most people don't understand your process — but your results always speak louder than explanations. 🍰",
  'Ryuk':     "...A Ryuk fan. Interesting. You're just here for the entertainment, aren't you? Watching chaos unfold from a comfortable distance. We see you. We respect it. 🍎",
  // Bleach
  'Ichigo':   "Ichigo fan. You never asked for the responsibility, but you took it anyway. You fight for people — not for glory, not for power — just because someone needed you to. That's real. 🌙",
  'Rukia':    "Rukia fan. Strong, elegant, and graceful even under pressure. You show up when it matters, no fanfare, no excuses. The quiet ones are always the most dangerous. 🐰",
  'Aizen':    "Aizen fan... You're playing chess while everyone else plays checkers. Genius-level patience. Just... make sure you're not becoming the villain of your own story. ☕",
  // Jujutsu Kaisen
  'Gojo':     "GOJO FAN! Limitless potential, infinite confidence — and somehow people still love you for it rather than resenting it. You make the impossible look easy. Probably annoyingly good at things. 🕶️",
  'Yuji':     "Yuji fan. You took on a burden that wasn't yours, and you carry it with a smile. That kind of resilience is genuinely superhuman. The most dangerous people are the kind ones. 👊",
  'Megumi':   "Megumi fan. Calculating but never cold. You have a very specific idea of what's worth protecting — and you'll descend into hell itself for it. That's a rare kind of conviction. 🐉",
  // HxH
  'Gon':      "Gon fan. Pure, joyful energy — but there's something terrifying underneath when someone you love is threatened. The most dangerous person is the one with nothing but love to lose. 🎣",
  'Killua':   "Killua fan. You've been through things that should've broken you, but you learned, adapted, and found someone worth running toward. Freedom looks good on you. ⚡",
  'Hisoka':   "...Hisoka fan. We're not going to ask. We'll just assume you love complex, deeply unpredictable people with impeccable aesthetic. Moving on. 🃏",
};

const SERIES_AVATARS = {
  'One Piece': [
    { name: 'Luffy', img: 'https://cdn.myanimelist.net/images/characters/9/310307.jpg' },
    { name: 'Zoro', img: 'https://cdn.myanimelist.net/images/characters/3/100534.jpg' },
    { name: 'Nami', img: 'https://cdn.myanimelist.net/images/characters/2/265407.jpg' },
    { name: 'Sanji', img: 'https://cdn.myanimelist.net/images/characters/8/261765.jpg' },
    { name: 'Robin', img: 'https://cdn.myanimelist.net/images/characters/2/261762.jpg' },
    { name: 'Ace', img: 'https://cdn.myanimelist.net/images/characters/6/236967.jpg' },
    { name: 'Law', img: 'https://cdn.myanimelist.net/images/characters/3/299155.jpg' },
    { name: 'Shanks', img: 'https://cdn.myanimelist.net/images/characters/3/119714.jpg' },
  ],
  'Naruto': [
    { name: 'Naruto', img: 'https://cdn.myanimelist.net/images/characters/2/284121.jpg' },
    { name: 'Sasuke', img: 'https://cdn.myanimelist.net/images/characters/9/131317.jpg' },
    { name: 'Kakashi', img: 'https://cdn.myanimelist.net/images/characters/7/284122.jpg' },
    { name: 'Itachi', img: 'https://cdn.myanimelist.net/images/characters/9/131274.jpg' },
    { name: 'Hinata', img: 'https://cdn.myanimelist.net/images/characters/7/270032.jpg' },
    { name: 'Gaara', img: 'https://cdn.myanimelist.net/images/characters/9/127379.jpg' },
  ],
  'Attack on Titan': [
    { name: 'Levi', img: 'https://cdn.myanimelist.net/images/characters/2/241413.jpg' },
    { name: 'Eren', img: 'https://cdn.myanimelist.net/images/characters/10/87622.jpg' },
    { name: 'Mikasa', img: 'https://cdn.myanimelist.net/images/characters/9/215563.jpg' },
    { name: 'Armin', img: 'https://cdn.myanimelist.net/images/characters/2/89921.jpg' },
  ],
  'Demon Slayer': [
    { name: 'Tanjiro', img: 'https://cdn.myanimelist.net/images/characters/6/368627.jpg' },
    { name: 'Rengoku', img: 'https://cdn.myanimelist.net/images/characters/9/390232.jpg' },
    { name: 'Zenitsu', img: 'https://cdn.myanimelist.net/images/characters/6/390231.jpg' },
    { name: 'Inosuke', img: 'https://cdn.myanimelist.net/images/characters/9/390241.jpg' },
  ],
  'Death Note': [
    { name: 'Light', img: 'https://cdn.myanimelist.net/images/characters/8/67952.jpg' },
    { name: 'L', img: 'https://cdn.myanimelist.net/images/characters/2/59681.jpg' },
    { name: 'Ryuk', img: 'https://cdn.myanimelist.net/images/characters/4/85765.jpg' },
  ],
  'Bleach': [
    { name: 'Ichigo', img: 'https://cdn.myanimelist.net/images/characters/4/55612.jpg' },
    { name: 'Rukia', img: 'https://cdn.myanimelist.net/images/characters/2/55614.jpg' },
    { name: 'Aizen', img: 'https://cdn.myanimelist.net/images/characters/4/55613.jpg' },
  ],
  'Jujutsu Kaisen': [
    { name: 'Gojo', img: 'https://cdn.myanimelist.net/images/characters/10/407371.jpg' },
    { name: 'Yuji', img: 'https://cdn.myanimelist.net/images/characters/9/399600.jpg' },
    { name: 'Megumi', img: 'https://cdn.myanimelist.net/images/characters/3/407372.jpg' },
  ],
  'Hunter x Hunter': [
    { name: 'Gon', img: 'https://cdn.myanimelist.net/images/characters/4/45128.jpg' },
    { name: 'Killua', img: 'https://cdn.myanimelist.net/images/characters/7/43836.jpg' },
    { name: 'Hisoka', img: 'https://cdn.myanimelist.net/images/characters/3/45126.jpg' },
  ],
};

const ALL_SERIES = Object.keys(SERIES_AVATARS);
const ALL_CHARACTERS = Object.keys(CHARACTER_MESSAGES);

function AvatarPickerModal({ current, onSelect, onClose }) {
  const [tab, setTab] = useState(ALL_SERIES[0]);
  const [selected, setSelected] = useState(current || '');

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal animate-slide-up" style={{ maxWidth: '700px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 className="modal-title">🎭 Choose Your Avatar</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px' }}>
          Pick your character — this will be your identity across AnimeLog
        </p>

        {/* Series tabs */}
        <div className="series-tabs">
          {ALL_SERIES.map(s => (
            <button key={s} className={`series-tab ${tab === s ? 'active' : ''}`}
              onClick={() => setTab(s)}>{s}</button>
          ))}
        </div>

        {/* Avatar grid */}
        <div className="avatar-picker-grid">
          {SERIES_AVATARS[tab].map(char => (
            <div key={char.name}
              className={`avatar-option ${selected === char.img ? 'selected' : ''}`}
              onClick={() => setSelected(char.img)}>
              <img src={char.img} alt={char.name}
                onError={e => { e.target.style.display = 'none'; e.target.parentElement.style.background = 'var(--bg-card)'; }} />
              <div className="avatar-name">{char.name}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { onSelect(selected); onClose(); }}>
            Set Avatar ✨
          </button>
        </div>
      </div>
    </div>
  );
}

function CharacterPickerModal({ current, onSelect, onClose }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(current || '');

  const filtered = ALL_CHARACTERS.filter(c => c.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal animate-slide-up" style={{ maxWidth: '560px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 className="modal-title">⭐ Favourite Character</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <input className="form-input" placeholder="Search character..." value={search}
          onChange={e => setSearch(e.target.value)} style={{ marginBottom: '16px' }} />

        <div className="character-grid">
          {filtered.map(char => (
            <div key={char}
              className={`character-option ${selected === char ? 'selected' : ''}`}
              onClick={() => setSelected(char)}>
              {char}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { onSelect(selected); onClose(); }}>
            Confirm ✅
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showCharPicker, setShowCharPicker] = useState(false);
  const [bio, setBio] = useState('');
  const [editBio, setEditBio] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!token) { navigate('/join'); return; }
    axios.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        setUser(res.data);
        setBio(res.data.bio || '');
        setLoading(false);
        if (res.data.avatar) localStorage.setItem('avatar', res.data.avatar);
      })
      .catch(() => { navigate('/join'); });
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const saveProfile = async (updates) => {
    setSaving(true);
    try {
      const res = await axios.patch('/api/auth/profile', updates, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(res.data);
      if (res.data.avatar) localStorage.setItem('avatar', res.data.avatar);
      showToast('✅ Profile updated!');
    } catch {
      showToast('❌ Save failed. Try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="skeleton" style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 20px' }} />
          <div className="skeleton" style={{ width: '200px', height: '24px', margin: '0 auto 12px' }} />
          <div className="skeleton" style={{ width: '300px', height: '16px', margin: '0 auto' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.startsWith('✅') ? 'toast-success' : 'toast-error'}`}>{toast}</div>
        </div>
      )}

      {showAvatarPicker && (
        <AvatarPickerModal
          current={user?.avatar}
          onSelect={img => saveProfile({ avatar: img, favouriteCharacter: user?.favouriteCharacter, bio: user?.bio })}
          onClose={() => setShowAvatarPicker(false)}
        />
      )}
      {showCharPicker && (
        <CharacterPickerModal
          current={user?.favouriteCharacter}
          onSelect={char => saveProfile({ avatar: user?.avatar, favouriteCharacter: char, bio: user?.bio })}
          onClose={() => setShowCharPicker(false)}
        />
      )}

      {/* Profile Hero */}
      <div className="profile-hero">
        {/* Avatar */}
        <div className="profile-avatar-wrap animate-float">
          {user?.avatar
            ? <img src={user.avatar} alt="avatar" className="profile-avatar-img" />
            : <div className="profile-avatar-placeholder">🎭</div>
          }
          <button className="avatar-edit-btn" onClick={() => setShowAvatarPicker(true)} title="Change avatar">
            ✏️
          </button>
        </div>

        {/* Name */}
        <h1 className="profile-username">{user?.username}</h1>
        <p style={{ color: 'var(--violet-light)', fontSize: '13px', marginBottom: '12px', fontWeight: 600 }}>
          {user?.favouriteSeries || 'Otaku'} Fan · Member since {new Date(user?.createdAt).getFullYear()}
        </p>

        {/* Bio */}
        {editBio ? (
          <div style={{ maxWidth: '400px', margin: '0 auto 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <textarea className="form-input" rows={3} value={bio}
              onChange={e => setBio(e.target.value)}
              placeholder="Write something about yourself..."
              style={{ resize: 'vertical', textAlign: 'left' }} />
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <button className="btn btn-primary btn-sm" disabled={saving}
                onClick={() => { saveProfile({ avatar: user?.avatar, favouriteCharacter: user?.favouriteCharacter, bio }); setEditBio(false); }}>
                {saving ? 'Saving...' : 'Save Bio'}
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => setEditBio(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <p className="profile-bio" onClick={() => setEditBio(true)} style={{ cursor: 'pointer' }} title="Click to edit bio">
            {user?.bio || <em style={{ opacity: 0.5 }}>Click to add a bio...</em>}
          </p>
        )}

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAvatarPicker(true)}>
            🎭 Change Avatar
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowCharPicker(true)}>
            ⭐ Pick Favourite Character
          </button>
        </div>

        {/* Personality message */}
        {user?.favouriteCharacter && CHARACTER_MESSAGES[user.favouriteCharacter] && (
          <div className="character-personality animate-slide-up">
            <strong style={{ color: 'var(--violet-light)', display: 'block', marginBottom: '8px', fontStyle: 'normal' }}>
              Ah, a {user.favouriteCharacter} fan...
            </strong>
            {CHARACTER_MESSAGES[user.favouriteCharacter]}
          </div>
        )}

        {user?.favouriteCharacter && !CHARACTER_MESSAGES[user.favouriteCharacter] && (
          <div className="character-personality" style={{ opacity: 0.7 }}>
            <em>A fan of {user.favouriteCharacter} — a person of culture indeed. 🫡</em>
          </div>
        )}
      </div>

      {/* Stats row */}
      <div style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '32px 40px' }}>
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-number">0</div>
            <div className="stat-label">Posts</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{user?.genres?.length || 0}</div>
            <div className="stat-label">Genres</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ fontSize: '24px' }}>{user?.interest || 'Both'}</div>
            <div className="stat-label">Passion</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ fontSize: '24px' }}>{user?.favouriteCharacter || '—'}</div>
            <div className="stat-label">Fav Character</div>
          </div>
        </div>
      </div>

      {/* Genres */}
      {user?.genres?.length > 0 && (
        <div className="section" style={{ textAlign: 'center' }}>
          <p className="section-label" style={{ marginBottom: '16px' }}>Favourite Genres</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {user.genres.map(g => (
              <span key={g} className="genre-badge" style={{ fontSize: '13px', padding: '6px 16px' }}>{g}</span>
            ))}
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
