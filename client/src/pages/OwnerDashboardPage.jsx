import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, PlusSquare, Trash2 } from 'lucide-react';
import { deleteListing, fetchMyListings } from '../services/listingService';
import { formatLabel, formatRupees } from '../utils/formatters';
import { StateMessage } from '../components/StateMessage';
import { StatusBadge } from '../components/StatusBadge';
import styles from './OwnerDashboardPage.module.css';

export function OwnerDashboardPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadListings() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchMyListings();
      setListings(data.listings);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadListings();
  }, []);

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}" and its uploaded photos?`)) return;
    try {
      await deleteListing(id);
      setListings((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Listings</h1>
          <p className={styles.subtitle}>
            New listings remain pending until approved by an admin.
          </p>
        </div>
        <Link to="/owner/listings/new" className="btn btnPrimary">
          <PlusSquare size={16} />
          Add Listing
        </Link>
      </div>

      {loading && <StateMessage type="loading" title="Loading your listings..." />}

      {!loading && error && (
        <StateMessage
          type="error"
          title="Could not load listings"
          message={error}
          action={
            <button type="button" className="btn" onClick={loadListings}>
              Retry
            </button>
          }
        />
      )}

      {!loading && !error && listings.length === 0 && (
        <StateMessage
          type="empty"
          title="No listings yet"
          message="Add your first room, flat, or PG to reach tenants."
          action={
            <Link to="/owner/listings/new" className="btn btnPrimary">
              <PlusSquare size={16} />
              Add Listing
            </Link>
          }
        />
      )}

      {!loading && !error && listings.length > 0 && (
        <div className={styles.list}>
          {listings.map((item) => {
            const cover = item.images?.[0];
            return (
              <article key={item.id} className={styles.item}>
                {cover ? (
                  <img
                    src={cover.file_path}
                    alt={item.title}
                    className={styles.thumb}
                  />
                ) : (
                  <div className={styles.placeholder}>No photo</div>
                )}

                <div>
                  <h2 className={styles.itemTitle}>{item.title}</h2>
                  <p className={styles.meta}>
                    {formatRupees(item.rent)}/mo · {formatRupees(item.deposit)} deposit ·{' '}
                    {item.locality}, {item.city} · {formatLabel(item.property_type)} (
                    {formatLabel(item.sharing_type)})
                  </p>
                  <div className={styles.badges}>
                    <StatusBadge status={item.approval_status} />
                    <StatusBadge
                      status={item.is_available ? 'available' : 'unavailable'}
                    />
                  </div>
                  {item.approval_status === 'rejected' && item.rejection_reason && (
                    <p className={styles.rejection}>
                      Reason: {item.rejection_reason}
                    </p>
                  )}
                </div>

                <div className={styles.actions}>
                  <Link to={`/owner/listings/${item.id}/edit`} className="btn">
                    <Pencil size={15} />
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btnDanger"
                    onClick={() => handleDelete(item.id, item.title)}
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
