import { memo, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#vapt', label: 'VAPT' },
  { href: '#why', label: 'About' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
];

function Navbar() {
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, closeMenu]);

  return (
    <nav>
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        <img src="/assets/png2.png" alt="" className="nav-logo-img" aria-hidden="true" />
        CYBERFRONT
      </Link>

      <button
        type="button"
        className={`nav-toggle${menuOpen ? ' open' : ''}`}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav-toggle-bar" />
        <span className="nav-toggle-bar" />
        <span className="nav-toggle-bar" />
      </button>

      <div id="nav-menu" className={`nav-menu${menuOpen ? ' open' : ''}`}>
        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="nav-cta nav-cta-mobile"
          onClick={() => {
            closeMenu();
            openBooking();
          }}
        >
          Schedule Free Consultation
        </button>
      </div>
    </nav>
  );
}

export default memo(Navbar);
