import { Link } from 'react-router-dom';
import {
  HiLocationMarker,
  HiPhone,
  HiDocumentText,
  HiShieldCheck,
  HiOutlineHeart,
  HiOutlineEye,
  HiOutlineUserGroup,
  HiOutlineCheckCircle,
  HiOutlineLightningBolt,
  HiOutlineShare,
  HiVolumeUp,
} from 'react-icons/hi';
import { MdEmergency, MdCall } from 'react-icons/md';
import QuickActionCard from '../components/QuickActionCard';
import { getSession } from '../utils/storage';
import './Dashboard.css';

export default function Dashboard() {

  return (
    <div className="page-shell">
      <div className="dashboard-hero">
        <div className="hero-content">
          <h1 className="hero-title">SafeHer Shield</h1>
          <p className="hero-sub">
            Your personal safety companion.<br />
            Access emergency tools instantly.
          </p>
        </div>
      </div>

      <div className="card-grid">
        <QuickActionCard
          to="/sos"
          icon={MdEmergency}
          title="SOS Emergency"
          subtitle="Share location & alert (demo)"
          variant="sos"
        />
        <QuickActionCard
          to="/siren"
          icon={HiVolumeUp}
          title="Siren Alert"
          subtitle="Play loud alarm"
        />
        <QuickActionCard
          to="/fake-call"
          icon={MdCall}
          title="Fake Call"
          subtitle="Simulated incoming call"
        />
      </div>

      <div className="dashboard-section">
        <h2 className="dashboard-section__title">Quick safety reminders</h2>
        <div className="dashboard-tips">
          <Link to="/tips" className="dashboard-tip">
            <span className="dashboard-tip__icon" aria-hidden>
              <HiOutlineEye />
            </span>
            <div className="dashboard-tip__text">
              <strong>Stay aware</strong>
              <span>Keep volume low and notice who is around you — especially at night.</span>
            </div>
          </Link>
          <Link to="/tips" className="dashboard-tip">
            <span className="dashboard-tip__icon" aria-hidden>
              <HiOutlineShare />
            </span>
            <div className="dashboard-tip__text">
              <strong>Share your trip</strong>
              <span>Send live location to someone you trust before you travel alone.</span>
            </div>
          </Link>
          <Link to="/tips" className="dashboard-tip">
            <span className="dashboard-tip__icon" aria-hidden>
              <HiOutlineUserGroup />
            </span>
            <div className="dashboard-tip__text">
              <strong>Trusted circle</strong>
              <span>Agree on check-in times so someone knows you arrived safely.</span>
            </div>
          </Link>
        </div>
      </div>

      <div className="dashboard-section">
        <h2 className="dashboard-section__title">Before you head out</h2>
        <ul className="dashboard-checklist">
          <li>
            <HiOutlineCheckCircle aria-hidden />
            <span>Add or review emergency contacts</span>
          </li>
          <li>
            <HiOutlineLightningBolt aria-hidden />
            <span>Charge your phone and enable location if you plan to use SOS or maps</span>
          </li>
          <li>
            <HiOutlineHeart aria-hidden />
            <span>In a real emergency, contact local emergency services first</span>
          </li>
        </ul>
      </div>

      <div className="dashboard-banner">
        <strong>About this app</strong>
        SafeHer is a demo: SOS, alerts, and calls are simulated for learning and UI practice.
        Nothing is sent to real emergency services from this project unless you wire your own
        backend. You can still use Report Incident to keep private notes on this device.
      </div>

      <div className="dashboard-cta-row">
        <Link to="/sos" className="btn btn-primary">
          Open SOS
        </Link>
        <Link to="/tips" className="btn btn-ghost">
          All safety tips
        </Link>
      </div>

      <footer className="dashboard-footer">
        <p style={{ margin: '0 0 8px' }}>
          <strong style={{ color: 'var(--color-text)' }}>SafeHer</strong> — Women safety toolkit
        </p>
        <p style={{ margin: 0 }}>
          For real help, use your country&apos;s emergency number (e.g. 112 / 911).{' '}
          <Link to="/contacts">Manage contacts</Link>
          {' · '}
          <Link to="/report">Reports</Link>
        </p>
      </footer>
    </div>
  );
}
