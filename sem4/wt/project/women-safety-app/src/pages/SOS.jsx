import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { coordsFromPosition, getCurrentPosition, vibrateSOS } from '../utils/geolocation';
import './SOS.css';

export default function SOS() {
  const [loading, setLoading] = useState(false);
  const [lastCoords, setLastCoords] = useState(null);

  const handleSOS = async () => {
    setLoading(true);
    setLastCoords(null);
    try {
      const position = await getCurrentPosition();
      const coords = coordsFromPosition(position);
      setLastCoords(coords);
      vibrateSOS();
      window.alert('Emergency alert sent (simulation)');
      toast.success('Emergency alert sent (simulation)', { autoClose: 4000 });
    } catch (err) {
      const msg =
        err?.message || 'Could not get your location. Check permissions.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <h1 className="page-title">Emergency SOS</h1>
      <p className="page-sub">
        Press the button to capture your location and simulate sending an alert.
        In a real app, this would notify contacts or services.
      </p>

      <div className="sos-panels">
        <div className="card">
          <p className="sos-panel__title">When you press SOS</p>
          <ol className="sos-steps">
            <li>Your browser may ask for location permission — allow it for this demo.</li>
            <li>We read GPS coordinates once and show them below after success.</li>
            <li>On phones that support it, the device may vibrate in a short pattern.</li>
            <li>This build does not send SMS, email, or call anyone automatically.</li>
          </ol>
        </div>

        <div className="card">
          <p className="sos-panel__title">If you are in real danger</p>
          <ul className="sos-tips">
            <li>Call your country&apos;s emergency number (e.g. 112, 911) directly from your phone app.</li>
            <li>Move toward crowded, well-lit places if you can do so safely.</li>
            <li>Keep emergency numbers in <Link to="/contacts">Contacts</Link> so they are easy to dial.</li>
          </ul>
        </div>
      </div>

      <div className="sos-actions">
        {loading ? (
          <div className="spinner-wrap">
            <div className="spinner" role="status" aria-label="Loading" />
            <span style={{ color: 'var(--color-text-muted)' }}>
              Getting your location…
            </span>
          </div>
        ) : (
          <button
            type="button"
            className="sos-btn-main"
            onClick={handleSOS}
            aria-label="Send SOS emergency alert"
          >
            SOS
          </button>
        )}

        {lastCoords && (
          <div className="card" style={{ width: '100%', maxWidth: 340 }}>
            <p style={{ margin: '0 0 8px', fontWeight: 600, fontSize: '0.9rem' }}>
              Last captured position
            </p>
            <p style={{ margin: 0, fontFamily: 'monospace', fontSize: '0.85rem' }}>
              Lat: {lastCoords.latitude.toFixed(6)}
              <br />
              Lng: {lastCoords.longitude.toFixed(6)}
            </p>
          </div>
        )}

        <div className="sos-quick-links">
          <Link to="/location">Open live map</Link>
          <Link to="/contacts">Emergency contacts</Link>
          <Link to="/tips">Safety tips</Link>
        </div>
      </div>

      <p className="sos-note">
        <strong>Demo reminder:</strong> Alerts and vibrations here are for learning only.
        Connect a backend and real notification services if you turn this into a production product.
      </p>
    </div>
  );
}
