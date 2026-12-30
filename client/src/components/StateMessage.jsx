import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import styles from './StateMessage.module.css';

export function StateMessage({ type = 'empty', title, message, action }) {
  return (
    <div className={styles.box} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' && <Loader2 size={24} className={styles.icon} />}
      {type === 'empty' && <Inbox size={24} className={styles.icon} />}
      {type === 'error' && (
        <AlertCircle size={24} className={`${styles.icon} ${styles.errorIcon}`} />
      )}
      {title && <h3 className={styles.title}>{title}</h3>}
      {message && <p className={styles.message}>{message}</p>}
      {action}
    </div>
  );
}
