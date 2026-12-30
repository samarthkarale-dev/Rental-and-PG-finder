import { Search } from 'lucide-react';
import styles from './SearchBar.module.css';

export function SearchBar({ filters, onChange, onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className={styles.bar} onSubmit={handleSubmit} role="search">
      <div className={styles.field}>
        <label className={styles.label} htmlFor="search-locality">
          City or locality
        </label>
        <input
          id="search-locality"
          type="text"
          className={styles.input}
          placeholder="e.g. Pune, Kothrud, BTM Layout"
          value={filters.locality}
          onChange={(e) => onChange({ locality: e.target.value })}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="search-type">
          Property type
        </label>
        <select
          id="search-type"
          className={styles.input}
          value={filters.propertyType}
          onChange={(e) => onChange({ propertyType: e.target.value })}
        >
          <option value="">All types</option>
          <option value="pg">PG</option>
          <option value="room">Room</option>
          <option value="flat">Flat</option>
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="search-max-rent">
          Max monthly rent (₹)
        </label>
        <input
          id="search-max-rent"
          type="number"
          min="0"
          step="500"
          className={styles.input}
          placeholder="e.g. 15000"
          value={filters.maxRent}
          onChange={(e) => onChange({ maxRent: e.target.value })}
        />
      </div>

      <button type="submit" className="btn btnPrimary">
        <Search size={16} />
        Search
      </button>
    </form>
  );
}
