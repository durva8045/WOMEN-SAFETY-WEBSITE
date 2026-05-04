import { useEffect, useState } from 'react';
import { MdCall, MdCallEnd } from 'react-icons/md';
import { HiPhoneIncoming } from 'react-icons/hi';
import { toast } from 'react-toastify';
import { startRingtone, stopRingtone } from '../utils/ringtone';
import { getContacts } from '../utils/storage';
import './FakeCall.css';

const DEFAULT_NAME = 'Mom';

/**
 * Simulates an incoming call UI with Web Audio ringtone.
 */
export default function FakeCall() {
  const [active, setActive] = useState(false);
  const [callerName, setCallerName] = useState(DEFAULT_NAME);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    setContacts(getContacts());
    return () => stopRingtone();
  }, []);

  const beginCall = () => {
    setActive(true);
    try {
      startRingtone();
    } catch {
      toast.warning('Could not start ringtone (audio may be blocked).');
    }
  };

  const endCall = (accepted) => {
    stopRingtone();
    setActive(false);
    if (accepted) toast.success('Call accepted (simulation)');
    else toast.info('Call declined');
  };

  if (active) {
    return (
      <div className="fake-call-screen" role="dialog" aria-label="Incoming call">
        <div className="fake-call-screen__inner">
          <p className="fake-call-screen__label" style={{ animation: 'pulseHero 2s infinite' }}>
            <HiPhoneIncoming aria-hidden /> Incoming call...
          </p>
          <div className="fake-call-avatar" aria-hidden style={{ boxShadow: '0 0 40px rgba(247, 37, 133, 0.4)' }}>
            <MdCall />
          </div>
          <h2 className="fake-call-screen__name" style={{ fontSize: '2.5rem', margin: '20px 0 5px' }}>{callerName}</h2>
          <p className="fake-call-screen__sub" style={{ opacity: 0.8 }}>Mobile · Slide to answer</p>
          <div className="fake-call-screen__actions">
            <button
              type="button"
              className="fake-call-btn fake-call-btn--reject"
              aria-label="Reject call"
              onClick={() => endCall(false)}
            >
              <MdCallEnd />
            </button>
            <button
              type="button"
              className="fake-call-btn fake-call-btn--accept"
              aria-label="Accept call"
              onClick={() => endCall(true)}
            >
              <MdCall />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <h1 className="page-title">Fake Call</h1>
      <p className="page-sub">
        <strong>Need a quick escape?</strong> The Fake Call tool simulates a highly realistic incoming phone call. 
        Use this feature to politely excuse yourself from uncomfortable, overwhelming, or potentially dangerous situations.
      </p>

      <div className="card" style={{ marginBottom: 24, background: 'var(--color-primary-soft)', border: '1px solid rgba(247, 37, 133, 0.2)' }}>
        <h3 style={{ margin: '0 0 8px', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <HiPhoneIncoming style={{color: 'var(--color-primary)'}}/> 
          How it Setup
        </h3>
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text)', lineHeight: 1.5 }}>
          Simply type the name of the person you want to "call" you, and press start. Make sure your device volume is up!
        </p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <label className="label" htmlFor="caller">
          Caller name
        </label>
        <input
          id="caller"
          className="input"
          value={callerName}
          onChange={(e) => setCallerName(e.target.value || 'Unknown')}
          placeholder="Who is &quot;calling&quot;?"
        />
        {contacts.length > 0 && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 10 }}>Or select from emergency contacts:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {contacts.map(c => (
                <button 
                  key={c.id} 
                  type="button" 
                  className="btn btn-outline" 
                  style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                  onClick={() => setCallerName(c.name)}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <button type="button" className="btn btn-primary btn-block" onClick={beginCall} style={{ fontSize: '1.1rem', padding: '16px' }}>
        Start Fake Call
      </button>
    </div>
  );
}
