import { NavLink } from 'react-router-dom';
import {
  HiHome,
  HiLocationMarker,
  HiPhone,
  HiDocumentText,
  HiShieldCheck,
} from 'react-icons/hi';
import { MdEmergency } from 'react-icons/md';
import './NavBar.css';

const links = [
  { to: '/', label: 'Home', icon: HiHome, end: true },
  { to: '/sos', label: 'SOS', icon: MdEmergency },
  { to: '/location', label: 'Map', icon: HiLocationMarker },
  { to: '/contacts', label: 'Contacts', icon: HiPhone },
  { to: '/report', label: 'Report', icon: HiDocumentText },
  { to: '/tips', label: 'Tips', icon: HiShieldCheck },
];

export default function NavBar() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {links.map((link) => {
        const IconComponent = link.icon;
        return (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `bottom-nav__link ${isActive ? 'bottom-nav__link--active' : ''}`
            }
          >
            <IconComponent className="bottom-nav__icon" aria-hidden />
            <span className="bottom-nav__label">{link.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
