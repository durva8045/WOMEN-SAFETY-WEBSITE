import { Link } from 'react-router-dom';

/**
 * Dashboard tile linking to a feature route.
 */
export default function QuickActionCard({ to, icon: Icon, title, subtitle, variant = 'default' }) {
  return (
    <Link
      to={to}
      className={`quick-action-card quick-action-card--${variant}`}
    >
      {Icon && (
        <span className="quick-action-card__icon">
          <Icon aria-hidden />
        </span>
      )}
      <span className="quick-action-card__title">{title}</span>
      {subtitle && (
        <span className="quick-action-card__sub">{subtitle}</span>
      )}
    </Link>
  );
}
