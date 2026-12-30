import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchSavedListings, unsaveListing } from '../services/savedService';
import { ListingCard } from '../components/ListingCard';
import { StateMessage } from '../components/StateMessage';

export function SavedListingsPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadSaved() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchSavedListings();
      setListings(data.listings);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSaved();
  }, []);

  async function handleRemove(id) {
    try {
      await unsaveListing(id);
      setListings((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1 style={{ margin: '0 0 8px', fontSize: '24px', fontWeight: 600 }}>Saved Listings</h1>
      <p style={{ margin: '0 0 24px', color: 'var(--color-text-muted)', fontSize: '14px' }}>
        Compare rooms, flats, and PGs you have bookmarked.
      </p>

      {loading && <StateMessage type="loading" title="Loading saved listings..." />}

      {!loading && error && (
        <StateMessage
          type="error"
          title="Could not load saved listings"
          message={error}
          action={<button type="button" className="btn" onClick={loadSaved}>Retry</button>}
        />
      )}

      {!loading && !error && listings.length === 0 && (
        <StateMessage
          type="empty"
          title="No saved listings yet"
          message="Browse listings and click Save to bookmark properties here."
          action={<Link to="/" className="btn btnPrimary">Browse listings</Link>}
        />
      )}

      {!loading && !error && listings.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {listings.map((item) => (
            <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <ListingCard listing={item} />
              <button
                type="button"
                className="btn btnDanger"
                onClick={() => handleRemove(item.id)}
              >
                Remove from saved
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
