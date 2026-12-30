import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Star, User } from 'lucide-react';
import { fetchListingById } from '../services/listingService';
import { formatDate, formatLabel, formatRupees } from '../utils/formatters';
import { ImageGallery } from '../components/ImageGallery';
import { ReviewsSection } from '../components/ReviewsSection';
import { TenantActionsCard } from '../components/TenantActionsCard';
import { StatusBadge } from '../components/StatusBadge';
import { StateMessage } from '../components/StateMessage';
import styles from './ListingDetailsPage.module.css';

export function ListingDetailsPage() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchListingById(id)
      .then((data) => setListing(data.listing))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <StateMessage type="loading" title="Loading listing details..." />
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="container">
        <StateMessage
          type="error"
          title="Listing unavailable"
          message={error || 'This listing could not be found.'}
          action={
            <Link to="/" className="btn">
              Back to listings
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={16} />
        Back to listings
      </Link>

      <div className={styles.grid}>
        <div>
          <div className={styles.card}>
            <ImageGallery images={listing.images} title={listing.title} />
          </div>

          <section className={styles.card}>
            <h1 className={styles.title}>{listing.title}</h1>
            <span className={styles.location}>
              <MapPin size={15} />
              {listing.address}, {listing.locality}, {listing.city}
            </span>

            <p style={{ marginTop: '16px', marginBottom: 0 }}>{listing.description}</p>
          </section>

          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>Property Details</h2>
            <div className={styles.facts}>
              <div>
                <span className={styles.factLabel}>Property type</span>
                <span className={styles.factValue}>{formatLabel(listing.property_type)}</span>
              </div>
              <div>
                <span className={styles.factLabel}>Sharing</span>
                <span className={styles.factValue}>{formatLabel(listing.sharing_type)}</span>
              </div>
              <div>
                <span className={styles.factLabel}>Gender preference</span>
                <span className={styles.factValue}>{formatLabel(listing.gender_preference)}</span>
              </div>
              <div>
                <span className={styles.factLabel}>Furnishing</span>
                <span className={styles.factValue}>{formatLabel(listing.furnishing)}</span>
              </div>
              <div>
                <span className={styles.factLabel}>Food</span>
                <span className={styles.factValue}>{formatLabel(listing.food_available)}</span>
              </div>
              <div>
                <span className={styles.factLabel}>Available from</span>
                <span className={styles.factValue}>{formatDate(listing.available_from)}</span>
              </div>
            </div>
          </section>

          {listing.amenities.length > 0 && (
            <section className={styles.card}>
              <h2 className={styles.sectionTitle}>Amenities</h2>
              <div className={styles.amenities}>
                {listing.amenities.map((amenity) => (
                  <span key={amenity.id} className={styles.amenityTag}>
                    {amenity.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          <ReviewsSection listingId={listing.id} />
        </div>

        <aside>
          <div className={styles.card}>
            <p className={styles.price}>{formatRupees(listing.rent)}/mo</p>
            <p className={styles.deposit}>
              Security deposit: {formatRupees(listing.deposit)}
            </p>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <StatusBadge status={listing.is_available ? 'available' : 'unavailable'} />
              {listing.average_rating !== null && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px' }}>
                  <Star size={14} />
                  {listing.average_rating} ({listing.review_count})
                </span>
              )}
            </div>
          </div>

          <div className={styles.card}>
            <h2 className={styles.sectionTitle}>Listed by</h2>
            <p style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
              <User size={16} />
              {listing.owner?.name}
            </p>

            {listing.owner?.phone ? (
              <div className={styles.phoneBox}>
                <Phone size={16} />
                <a href={`tel:${listing.owner.phone}`}>{listing.owner.phone}</a>
              </div>
            ) : (
              <p className={styles.loginNotice}>
                <Link to="/login" className={styles.loginLink}>
                  Log in
                </Link>{' '}
                to view the owner&apos;s phone number.
              </p>
            )}
          </div>

          <TenantActionsCard listingId={listing.id} />
        </aside>
      </div>
    </div>
  );
}
