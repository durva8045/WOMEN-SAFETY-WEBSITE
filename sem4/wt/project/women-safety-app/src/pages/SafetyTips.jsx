import {
  HiEye,
  HiLocationMarker,
  HiMoon,
  HiSpeakerphone,
  HiUserGroup,
} from 'react-icons/hi';
import { BsShieldLock } from 'react-icons/bs';

const tips = [
  {
    icon: HiEye,
    title: 'Stay aware',
    text: 'Keep headphones volume low and scan your environment when walking, especially at night.',
  },
  {
    icon: HiLocationMarker,
    title: 'Share live location',
    text: 'Share your trip or live location with trusted contacts when traveling alone.',
  },
  {
    icon: HiMoon,
    title: 'Avoid isolated areas',
    text: 'Stick to well-lit, populated routes. If something feels off, change direction or enter a busy place.',
  },
  {
    icon: HiUserGroup,
    title: 'Trust your circle',
    text: 'Agree on check-in times with friends or family so someone knows you arrived safely.',
  },
  {
    icon: HiSpeakerphone,
    title: 'Use your voice',
    text: 'A loud, clear “No” or calling attention can deter unwanted attention in public.',
  },
  {
    icon: BsShieldLock,
    title: 'Lock devices',
    text: 'Use a strong screen lock and know how to quickly call emergency services from the lock screen.',
  },
];

export default function SafetyTips() {
  return (
    <div className="page-shell">
      <h1 className="page-title">Safety Tips</h1>
      <p className="page-sub">
        Practical habits that complement tools like SOS and emergency contacts.
      </p>

      <div className="stagger-list" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {tips.map((tip) => {
          const IconComponent = tip.icon;
          return (
            <article key={tip.title} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <span
                style={{
                  flexShrink: 0,
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.35rem',
                }}
                aria-hidden
              >
                <IconComponent />
              </span>
              <div>
                <h2 style={{ margin: '0 0 6px', fontSize: '1rem' }}>{tip.title}</h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                  {tip.text}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
