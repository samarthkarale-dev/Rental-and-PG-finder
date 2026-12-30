import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  fetchReceivedEnquiries,
  fetchSentEnquiries,
  replyToEnquiry,
} from '../services/enquiryService';
import { formatDate } from '../utils/formatters';
import { StateMessage } from '../components/StateMessage';
import { StatusBadge } from '../components/StatusBadge';
import styles from './EnquiriesPage.module.css';

export function EnquiriesPage() {
  const { user } = useAuth();
  const isOwner = user?.role === 'owner';

  const [enquiries, setEnquiries] = useState([]);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState(null);

  async function loadEnquiries() {
    setLoading(true);
    setError('');
    try {
      const data = isOwner ? await fetchReceivedEnquiries() : await fetchSentEnquiries();
      setEnquiries(data.enquiries);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEnquiries();
  }, [isOwner]);

  async function handleReply(event, id) {
    event.preventDefault();
    const text = (replyDrafts[id] || '').trim();
    if (!text) return;

    setSavingId(id);
    setError('');
    try {
      const data = await replyToEnquiry(id, text);
      setEnquiries((prev) => prev.map((item) => (item.id === id ? data.enquiry : item)));
      setReplyDrafts((prev) => ({ ...prev, [id]: '' }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="container">
      <h1 style={{ margin: '0 0 8px', fontSize: '24px', fontWeight: 600 }}>
        {isOwner ? 'Received Enquiries' : 'My Enquiries'}
      </h1>
      <p style={{ margin: '0 0 24px', color: 'var(--color-text-muted)', fontSize: '14px' }}>
        {isOwner
          ? 'Reply to tenants interested in your properties.'
          : 'Track questions you sent to property owners.'}
      </p>

      {loading && <StateMessage type="loading" title="Loading enquiries..." />}

      {!loading && error && (
        <StateMessage
          type="error"
          title="Could not load enquiries"
          message={error}
          action={<button type="button" className="btn" onClick={loadEnquiries}>Retry</button>}
        />
      )}

      {!loading && !error && enquiries.length === 0 && (
        <StateMessage
          type="empty"
          title="No enquiries yet"
          message={
            isOwner
              ? 'Enquiries from tenants will appear here.'
              : 'Open any listing to send a question to the owner.'
          }
        />
      )}

      {!loading && !error && enquiries.length > 0 && (
        <div className={styles.list}>
          {enquiries.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.header}>
                <div>
                  <Link to={`/listings/${item.listing_id}`} className={styles.listingTitle}>
                    {item.listing_title}
                  </Link>
                  <p className={styles.meta}>
                    {item.locality}, {item.city} · {formatDate(item.created_at)} ·{' '}
                    {isOwner
                      ? `From ${item.tenant_name} (${item.tenant_phone})`
                      : `Owner: ${item.owner_name}`}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <p className={styles.message}>{item.message}</p>

              {item.owner_reply ? (
                <div className={styles.replyBox}>
                  <strong>Owner reply:</strong> {item.owner_reply}
                </div>
              ) : isOwner ? (
                <form className={styles.replyForm} onSubmit={(e) => handleReply(e, item.id)}>
                  <label htmlFor={`reply-${item.id}`} className="sr-only">
                    Reply to enquiry
                  </label>
                  <textarea
                    id={`reply-${item.id}`}
                    rows={2}
                    className={styles.textarea}
                    placeholder="Write your reply..."
                    value={replyDrafts[item.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    required
                  />
                  <div>
                    <button
                      type="submit"
                      className="btn btnPrimary"
                      disabled={savingId === item.id}
                    >
                      {savingId === item.id ? 'Sending...' : 'Send Reply'}
                    </button>
                  </div>
                </form>
              ) : (
                <p className={styles.meta}>Waiting for owner reply.</p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
