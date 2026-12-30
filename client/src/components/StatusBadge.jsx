import styles from './StatusBadge.module.css';

const VARIANT_MAP = {
  approved: 'success',
  available: 'success',
  replied: 'success',
  reviewed: 'success',
  pending: 'warning',
  open: 'warning',
  rejected: 'danger',
  unavailable: 'danger',
  dismissed: 'neutral',
  closed: 'neutral',
};

export function StatusBadge({ status, label }) {
  const key = (status || '').toLowerCase();
  const variant = VARIANT_MAP[key] || 'neutral';
  const text = label || (status ? status.charAt(0).toUpperCase() + status.slice(1) : '');
  return <span className={`${styles.badge} ${styles[variant]}`}>{text}</span>;
}
