import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';//Used to show popup messages (notifications
import { MdLocalHospital, MdLocalPolice } from 'react-icons/md';
import { HiOutlineLibrary } from 'react-icons/hi';
import { coordsFromPosition, getCurrentPosition } from '../utils/geolocation';

/** Google Maps embed centered on lat,lng (marker implied by query). */
function mapEmbedUrl(lat, lng) {
  const q = encodeURIComponent(`${lat},${lng}`);
  return `https://www.google.com/maps?q=${q}&z=16&output=embed`;
}

export default function LiveLocation() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [coords, setCoords] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const position = await getCurrentPosition();
      setCoords(coordsFromPosition(position));
      toast.success('Location updated');
    } catch (err) {
      const msg =
        err?.message || 'Location unavailable. Allow location in browser settings.';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <div className="page-shell">
      <h1 className="page-title">Live Location</h1>
      <p className="page-sub">
        <strong>Pinpoint accuracy.</strong> Your device's GPS is triangulating your real-time coordinates. 
        You can use this map to rapidly identify your surroundings, read your exact latitude and longitude, 
        and find the quickest route to simulated nearby safe zones such as Police Stations or Hospitals.
      </p>

      {loading && (
        <div className="spinner-wrap">
          <div className="spinner" role="status" aria-label="Loading location" />
        </div>
      )}

      {!loading && error && (
        <div className="card" style={{ marginBottom: 16 }}>
          <p style={{ margin: 0, color: 'var(--color-primary)' }}>{error}</p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ marginTop: 12 }}
            onClick={refresh}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && coords && (
        <>
          <div className="card" style={{ marginBottom: 16 }}>
            <p style={{ margin: '0 0 6px', fontWeight: 600 }}>Coordinates</p>
            <p style={{ margin: 0, fontFamily: 'monospace', fontSize: '0.9rem' }}>
              Latitude: {coords.latitude.toFixed(6)}
              <br />
              Longitude: {coords.longitude.toFixed(6)}
            </p>
            <p style={{ margin: '12px 0 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              The map pin marks this position (Google Maps embed).
            </p>
          </div>

          <iframe
            title="Map showing your location"
            className="map-iframe"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapEmbedUrl(coords.latitude, coords.longitude)}
            style={{ marginBottom: 16 }}
          />

          <div className="card" style={{ marginBottom: 16 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MdLocalPolice style={{color: 'var(--color-primary)'}}/> 
              Nearby Safe Zones (Demo)
            </h3>
            
            <div className="stagger-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: 'var(--color-surface-elevated)', borderRadius: '12px', border: '1px solid var(--color-border)', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(247, 37, 133, 0.15)', padding: '10px', borderRadius: '10px', color: 'var(--color-primary)' }}><MdLocalPolice size={24}/></div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Central City Police Station</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Emergency Response • Open 24/7</div>
                  </div>
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-primary)', display: 'flex', alignItems: 'center' }}>0.4 mi</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: 'var(--color-surface-elevated)', borderRadius: '12px', border: '1px solid var(--color-border)', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(114, 9, 183, 0.15)', padding: '10px', borderRadius: '10px', color: 'var(--color-secondary)' }}><MdLocalHospital size={24}/></div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Metropolitan General Hospital</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Trauma Center • Emergency Ward</div>
                  </div>
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-secondary)', display: 'flex', alignItems: 'center' }}>1.2 mi</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-outline btn-block"
            style={{ marginTop: 16 }}
            onClick={refresh}
          >
            Refresh location
          </button>
        </>
      )}
    </div>
  );
}
