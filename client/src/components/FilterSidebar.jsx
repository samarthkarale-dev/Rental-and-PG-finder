import styles from './FilterSidebar.module.css';

export function FilterSidebar({
  filters,
  amenities,
  onChange,
  onToggleAmenity,
  onApply,
  onReset,
}) {
  return (
    <aside className={styles.panel} aria-label="Filter listings">
      <div className={styles.header}>
        <h2 className={styles.title}>Filters</h2>
        <button type="button" className={styles.resetBtn} onClick={onReset}>
          Reset all
        </button>
      </div>

      <div className={styles.group}>
        <label className={styles.label} htmlFor="filter-city">City</label>
        <input
          id="filter-city"
          type="text"
          className={styles.input}
          placeholder="Pune, Bengaluru..."
          value={filters.city}
          onChange={(e) => onChange({ city: e.target.value })}
        />
      </div>

      <div className={styles.group}>
        <span className={styles.label}>Monthly rent range (₹)</span>
        <div className={styles.rangeRow}>
          <input
            aria-label="Minimum rent"
            type="number"
            min="0"
            className={styles.input}
            placeholder="Min"
            value={filters.minRent}
            onChange={(e) => onChange({ minRent: e.target.value })}
          />
          <input
            aria-label="Maximum rent"
            type="number"
            min="0"
            className={styles.input}
            placeholder="Max"
            value={filters.maxRent}
            onChange={(e) => onChange({ maxRent: e.target.value })}
          />
        </div>
      </div>

      <div className={styles.group}>
        <label className={styles.label} htmlFor="filter-sharing">Sharing type</label>
        <select
          id="filter-sharing"
          className={styles.input}
          value={filters.sharingType}
          onChange={(e) => onChange({ sharingType: e.target.value })}
        >
          <option value="">Any</option>
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="triple">Triple</option>
          <option value="entire">Entire</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label} htmlFor="filter-gender">Gender preference</label>
        <select
          id="filter-gender"
          className={styles.input}
          value={filters.genderPreference}
          onChange={(e) => onChange({ genderPreference: e.target.value })}
        >
          <option value="">Any</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label} htmlFor="filter-furnishing">Furnishing</label>
        <select
          id="filter-furnishing"
          className={styles.input}
          value={filters.furnishing}
          onChange={(e) => onChange({ furnishing: e.target.value })}
        >
          <option value="">Any</option>
          <option value="furnished">Furnished</option>
          <option value="semi_furnished">Semi-Furnished</option>
          <option value="unfurnished">Unfurnished</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label} htmlFor="filter-food">Food availability</label>
        <select
          id="filter-food"
          className={styles.input}
          value={filters.foodAvailable}
          onChange={(e) => onChange({ foodAvailable: e.target.value })}
        >
          <option value="">Any</option>
          <option value="included">Included</option>
          <option value="optional">Optional</option>
          <option value="none">Not provided</option>
        </select>
      </div>

      {amenities.length > 0 && (
        <div className={styles.group}>
          <span className={styles.label}>Amenities</span>
          <div className={styles.amenityList}>
            {amenities.map((amenity) => (
              <label key={amenity.id} className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={filters.amenityIds.includes(amenity.id)}
                  onChange={() => onToggleAmenity(amenity.id)}
                />
                {amenity.name}
              </label>
            ))}
          </div>
        </div>
      )}

      <button type="button" className={`btn btnPrimary ${styles.applyBtn}`} onClick={onApply}>
        Apply filters
      </button>
    </aside>
  );
}
