import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');
  const avatar = localStorage.getItem('avatar');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('avatar');
    navigate('/join');
  };

  return (
    <header>
      <nav className="navbar" style={{
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
        background: scrolled ? 'rgba(7,7,15,0.98)' : 'rgba(7,7,15,0.85)'
      }}>
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          Anime<span style={{ color: 'var(--rose)', WebkitTextFillColor: 'var(--rose)' }}>Log</span>
        </Link>

        {/* Desktop links */}
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/anime" onClick={() => setMenuOpen(false)}>Anime</NavLink></li>
          <li><NavLink to="/manga" onClick={() => setMenuOpen(false)}>Manga</NavLink></li>
          <li><NavLink to="/gallery" onClick={() => setMenuOpen(false)}>Gallery</NavLink></li>
          <li>
            <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
              Shop <span className="nav-badge">NEW</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chat" onClick={() => setMenuOpen(false)}>
              Chat 💬
            </NavLink>
          </li>
        </ul>

        {/* Right side */}
        <div className="navbar-right">
          {token ? (
            <>
              <span
                className="nav-username"
                onClick={() => navigate('/profile')}
                title="View Profile"
              >
                {avatar
                  ? <img src={avatar} alt="avatar" className="nav-avatar" />
                  : <span style={{ fontSize: '22px' }}>👤</span>
                }
              </span>
              <span className="nav-username" onClick={() => navigate('/profile')} style={{ cursor: 'pointer' }}>
                {username}
              </span>
              <button
                className="btn btn-secondary btn-sm"
                onClick={handleLogout}
                style={{ marginLeft: '4px' }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/join" className="btn btn-primary btn-sm">Join Us</Link>
          )}

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        </div>
      </nav>
    </header>
  );
}
