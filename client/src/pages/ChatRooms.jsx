import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ROOMS = [
  { id: 'general',         emoji: '🌐', name: 'General',           desc: 'All things anime' },
  { id: 'one-piece',       emoji: '🏴‍☠️', name: 'One Piece',         desc: 'Straw Hat Pirates only' },
  { id: 'naruto',          emoji: '🍥', name: 'Naruto',             desc: 'Believe it!' },
  { id: 'aot',             emoji: '⚔️', name: 'Attack on Titan',    desc: 'For the glory of humanity' },
  { id: 'demon-slayer',    emoji: '🔥', name: 'Demon Slayer',       desc: 'Set your heart ablaze' },
  { id: 'recommendations', emoji: '💡', name: 'Recommendations',    desc: 'What to watch next?' },
  { id: 'spoilers',        emoji: '⚠️', name: 'Spoilers',           desc: "You've been warned 💀" },
  { id: 'memes',           emoji: '😂', name: 'Memes',              desc: 'Unhinged otaku energy' },
];

function formatTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatRooms() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');
  const [room, setRoom] = useState(ROOMS[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [onlineCount, setOnlineCount] = useState(0);
  const [sysLog, setSysLog] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState('');
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  // Init socket once — connect through Vite proxy
  useEffect(() => {
    const s = io(window.location.origin, {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
    });
    socketRef.current = s;

    s.on('connect', () => { setConnected(true); setError(''); });
    s.on('connect_error', (err) => {
      setConnected(false);
      setError('⚠️ Could not connect to chat server. Make sure the backend is running on port 5000.');
    });
    s.on('disconnect', () => setConnected(false));

    return () => s.disconnect();
  }, []);

  // Join room + load history when room changes
  useEffect(() => {
    const s = socketRef.current;
    if (!s) return;

    setMessages([]);
    setSysLog([]);
    setOnlineCount(0);

    s.emit('join-room', { room: room.id, token });

    // Load message history
    axios.get(`/api/messages/${room.id}`)
      .then(res => setMessages(Array.isArray(res.data) ? res.data : []))
      .catch(() => {});

    const onMsg    = (msg)        => setMessages(prev => [...prev, msg]);
    const onCount  = (count)      => setOnlineCount(count);
    const onJoined = ({ username: u }) => addSys(`${u} joined #${room.name} 👋`);
    const onLeft   = ({ username: u }) => addSys(`${u} left the room`);

    s.on('receive-message', onMsg);
    s.on('user-count',      onCount);
    s.on('user-joined',     onJoined);
    s.on('user-left',       onLeft);

    return () => {
      s.off('receive-message', onMsg);
      s.off('user-count',      onCount);
      s.off('user-joined',     onJoined);
      s.off('user-left',       onLeft);
    };
  }, [room.id]);

  const addSys = (msg) => setSysLog(prev => [...prev, { msg, id: Date.now() + Math.random() }]);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sysLog]);

  const sendMessage = () => {
    const s = socketRef.current;
    if (!input.trim() || !s) return;
    if (!token) { navigate('/join'); return; }
    s.emit('send-message', { room: room.id, content: input.trim(), token });
    setInput('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div className="chat-layout">
      {/* ── SIDEBAR ── */}
      <aside className="chat-sidebar">
        <div>
          <p className="chat-sidebar-title" style={{ padding: '20px 20px 4px' }}>💬 Chat Rooms</p>
          <div style={{ padding: '4px 20px 12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: connected ? 'var(--green)' : '#ef4444', display: 'inline-block' }} />
            <span style={{ color: connected ? 'var(--green)' : '#ef4444' }}>
              {connected ? `${onlineCount} online` : 'Connecting…'}
            </span>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {ROOMS.map(r => (
            <div key={r.id}
              className={`room-item ${room.id === r.id ? 'active' : ''}`}
              onClick={() => setRoom(r)}>
              <span className="room-emoji">{r.emoji}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: '13px' }}>{r.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.desc}</div>
              </div>
              {room.id === r.id && <div className="online-dot" />}
            </div>
          ))}
        </div>

        {/* User info */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
          {token ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--gradient-violet)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '13px', flexShrink: 0 }}>
                {username?.[0]?.toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600 }}>{username}</div>
                <div style={{ fontSize: '11px', color: 'var(--green)' }}>● Online</div>
              </div>
            </div>
          ) : (
            <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => navigate('/join')}>
              Login to Chat
            </button>
          )}
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="chat-main">
        {/* Header */}
        <div className="chat-header">
          <span style={{ fontSize: '22px' }}>{room.emoji}</span>
          <div>
            <div className="chat-room-name">{room.name}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{room.desc}</div>
          </div>
          <div style={{ marginLeft: 'auto', fontSize: '12px', color: connected ? 'var(--green)' : '#ef4444', fontWeight: 600 }}>
            ● {connected ? `${onlineCount} online` : 'offline'}
          </div>
        </div>

        {/* Connection error */}
        {error && (
          <div style={{ padding: '12px 24px', background: 'rgba(239,68,68,0.1)', borderBottom: '1px solid rgba(239,68,68,0.2)', fontSize: '13px', color: '#fca5a5' }}>
            {error}
          </div>
        )}

        {/* Messages */}
        <div className="chat-messages">
          <div className="system-msg" style={{ padding: '8px 12px', background: 'rgba(124,58,237,0.08)', borderRadius: 'var(--radius-md)', marginBottom: '8px' }}>
            Welcome to <strong style={{ color: 'var(--violet-light)' }}>#{room.name}</strong> {room.emoji} — {room.desc}
          </div>

          {messages.length === 0 && !error && (
            <div className="system-msg" style={{ marginTop: '20px' }}>
              No messages yet — be the first to say something! 👋
            </div>
          )}

          {messages.map((msg, i) => {
            const isOwn = msg.author?.username === username;
            return (
              <div key={msg._id || i} className="chat-msg" style={{ flexDirection: isOwn ? 'row-reverse' : 'row' }}>
                <div className="chat-msg-avatar-placeholder" style={{ background: isOwn ? 'var(--gradient-violet)' : 'linear-gradient(135deg,#e11d48,#be123c)' }}>
                  {(msg.author?.username || 'A')[0].toUpperCase()}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: isOwn ? 'flex-end' : 'flex-start' }}>
                  <div className="chat-msg-header">
                    <span className="chat-msg-username" style={{ color: isOwn ? 'var(--rose-light)' : 'var(--violet-light)' }}>
                      {isOwn ? 'You' : (msg.author?.username || 'Anon')}
                    </span>
                    <span className="chat-msg-time">{formatTime(msg.createdAt)}</span>
                  </div>
                  <div className="chat-msg-text" style={{
                    borderRadius: isOwn ? 'var(--radius-md) 0 var(--radius-md) var(--radius-md)' : '0 var(--radius-md) var(--radius-md) var(--radius-md)',
                    background: isOwn ? 'rgba(225,29,72,0.12)' : 'rgba(255,255,255,0.04)',
                    borderColor: isOwn ? 'rgba(225,29,72,0.3)' : 'var(--border)',
                  }}>
                    {msg.content}
                  </div>
                </div>
              </div>
            );
          })}

          {sysLog.map(s => <div key={s.id} className="system-msg">{s.msg}</div>)}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="chat-input-area">
          {token ? (
            <>
              <input
                className="chat-input"
                placeholder={`Message #${room.name}…`}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                maxLength={500}
              />
              <button className="btn btn-primary btn-sm" onClick={sendMessage} disabled={!input.trim() || !connected}>
                Send ✈️
              </button>
            </>
          ) : (
            <div style={{ flex: 1, textAlign: 'center' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                🔒{' '}
                <button style={{ background: 'none', border: 'none', color: 'var(--violet-light)', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }}
                  onClick={() => navigate('/join')}>Login</button>{' '}
                to join the conversation
              </span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
