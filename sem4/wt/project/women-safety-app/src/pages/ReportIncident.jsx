import { useState } from 'react';
import { toast } from 'react-toastify';
import { coordsFromPosition, getCurrentPosition } from '../utils/geolocation';
import { addReport, getReports } from '../utils/storage';

function newId() {
  return `r_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export default function ReportIncident() {
  const [description, setDescription] = useState('');
  const [locationManual, setLocationManual] = useState('');
  const [locationAuto, setLocationAuto] = useState('');
  const [locLoading, setLocLoading] = useState(false);
  const [reports, setReports] = useState(() => getReports());

  const fillLocation = async () => {
    setLocLoading(true);
    try {
      const pos = await getCurrentPosition();
      const c = coordsFromPosition(pos);
      const text = `${c.latitude.toFixed(5)}, ${c.longitude.toFixed(5)}`;
      setLocationAuto(text);
      toast.success('Location captured from GPS');
    } catch (err) {
      toast.error(err?.message || 'Could not read location');
    } finally {
      setLocLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const desc = description.trim();
    if (!desc) {
      toast.warning('Please describe what happened.');
      return;
    }
    const loc = [locationAuto, locationManual.trim()].filter(Boolean).join(' · ') || 'Not specified';
    const entry = {
      id: newId(),
      description: desc,
      location: loc,
      createdAt: new Date().toISOString(),
    };
    addReport(entry);
    setReports(getReports());
    setDescription('');
    setLocationManual('');
    setLocationAuto('');
    toast.success('Report saved on this device');
  };

  return (
    <div className="page-shell">
      <h1 className="page-title">Report Incident</h1>
      <p className="page-sub">
        <strong>Your Voice Matters.</strong> Documenting incidents—even minor ones—creates a crucial paper trail. 
        Records are stored securely and locally on your device. This can be used later to share with 
        authorities, trusted contacts, or kept for your personal records. Stay safe, stay prepared.
      </p>

      <form className="card" onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
        <label className="label" htmlFor="rep-desc">
          Description
        </label>
        <textarea
          id="rep-desc"
          className="textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What happened? When and where?"
          required
        />

        <label className="label" htmlFor="rep-loc" style={{ marginTop: 14 }}>
          Location (optional manual)
        </label>
        <input
          id="rep-loc"
          className="input"
          value={locationManual}
          onChange={(e) => setLocationManual(e.target.value)}
          placeholder="Address or place name"
        />

        {locationAuto && (
          <p style={{ margin: '10px 0 0', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            GPS: <span style={{ fontFamily: 'monospace' }}>{locationAuto}</span>
          </p>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={fillLocation}
            disabled={locLoading}
          >
            {locLoading ? 'Getting location…' : 'Use current location'}
          </button>
          <button type="submit" className="btn btn-primary btn-sm">
            Submit report
          </button>
        </div>
      </form>

      <h2 style={{ fontSize: '1.05rem', margin: '0 0 12px' }}>Your reports</h2>
      {reports.length === 0 ? (
        <p style={{ color: 'var(--color-text-muted)' }}>No reports yet.</p>
      ) : (
        <ul className="stagger-list" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {reports.map((r) => (
            <li key={r.id} className="card">
              <p style={{ margin: '0 0 8px', fontWeight: 600 }}>{r.description}</p>
              <p style={{ margin: '0 0 6px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                {r.location}
              </p>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                {new Date(r.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
