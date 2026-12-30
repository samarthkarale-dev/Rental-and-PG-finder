import { Link } from 'react-router-dom';
import { Building2, MapPin } from 'lucide-react';
import { formatLabel, formatRupees } from '../utils/formatters';
import { StatusBadge } from './StatusBadge';
import styles from './ListingCard.module.css';

export function ListingCard({ listing }) {
  const cover = listing.images?.[0];

  return (
    <Link to={`/listings/${listing.id}`} className={styles.card}>
      <div className={styles.media}>
        {cover ? (
          <img src={cover.file_path} alt={listing.title} className={styles.image} />
        ) : (
          <Building2 size={32} aria-label="No listing photo" />
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.priceRow}>
          <span className={styles.rent}>{formatRupees(listing.rent)}/mo</span>
          <span className={styles.deposit}>{formatRupees(listing.deposit)} deposit</span>
        </div>

        <h3 className={styles.title}>{listing.title}</h3>

        <span className={styles.location}>
          <MapPin size={14} />
          {listing.locality}, {listing.city}
        </span>

        <div className={styles.tags}>
          <span className={styles.tag}>{formatLabel(listing.property_type)}</span>
          <span className={styles.tag}>{formatLabel(listing.sharing_type)}</span>
          <StatusBadge status={listing.is_available ? 'available' : 'unavailable'} />
        </div>
      </div>
    </Link>
  );
}
