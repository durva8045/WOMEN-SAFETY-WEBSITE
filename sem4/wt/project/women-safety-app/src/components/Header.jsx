import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  HiOutlineLogout, 
  HiHome, 
  HiLocationMarker, 
  HiPhone, 
  HiDocumentText, 
  HiShieldCheck 
} from 'react-icons/hi';
import { MdEmergency } from 'react-icons/md';
import { BsMoonFill, BsSunFill } from 'react-icons/bs';
import { FaFemale } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { clearSession, getSession } from '../utils/storage';
import { toast } from 'react-toastify';
import './Header.css';

const links = [
  { to: '/', label: 'Home', icon: HiHome, end: true },
  { to: '/sos', label: 'SOS', icon: MdEmergency },
  { to: '/location', label: 'Map', icon: HiLocationMarker },
  { to: '/contacts', label: 'Contacts', icon: HiPhone },
  { to: '/report', label: 'Report', icon: HiDocumentText },
  { to: '/tips', label: 'Tips', icon: HiShieldCheck },
];

export default function Header({ title = 'SafeHer' }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const session = getSession();

  const handleLogout = () => {
    clearSession();
    toast.info('You have been logged out.');
    navigate('/login', { replace: true });
  };

  return (
    <header className="app-header">
      <div className="app-header__top">
        <Link to="/" className="app-header__brand">
          <span className="app-header__logo" aria-hidden>
            <FaFemale />
          </span>
          <span className="app-header__title">{title}</span>
        </Link>
        <div className="app-header__actions">
          {session?.email && (
            <span className="app-header__email" title={session.email}>
              {session.email.split('@')[0]}
            </span>
          )}
          <button
            type="button"
            className="app-header__icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <BsSunFill /> : <BsMoonFill />}
          </button>
          <button
            type="button"
            className="app-header__icon-btn"
            onClick={handleLogout}
            aria-label="Log out"
          >
            <HiOutlineLogout />
          </button>
        </div>
      </div>

      {session?.email && (
        <nav className="app-header__nav">
          {links.map((link) => {
            const IconComponent = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `app-header__nav-link ${isActive ? 'app-header__nav-link--active' : ''}`
                }
              >
                <IconComponent className="app-header__nav-icon" aria-hidden />
                <span className="app-header__nav-label">{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
