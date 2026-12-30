import { useEffect, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { fetchAmenities, fetchPublicListings } from '../services/listingService';
import { SearchBar } from '../components/SearchBar';
import { FilterSidebar } from '../components/FilterSidebar';
import { ListingCard } from '../components/ListingCard';
import { StateMessage } from '../components/StateMessage';
import styles from './HomePage.module.css';

const EMPTY_FILTERS = {
  city: '',
  locality: '',
  minRent: '',
  maxRent: '',
  propertyType: '',
  sharingType: '',
  genderPreference: '',
  furnishing: '',
  foodAvailable: '',
  amenityIds: [],
  sort: 'newest',
  page: 1,
};

export function HomePage() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(EMPTY_FILTERS);
  const [amenities, setAmenities] = useState([]);
  const [listings, setListings] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  useEffect(() => {
    fetchAmenities()
      .then((data) => setAmenities(data.amenities))
      .catch(() => setAmenities([]));
  }, []);

  async function loadListings(activeFilters) {
    setLoading(true);
    setError('');
    try {
      const data = await fetchPublicListings({
        city: activeFilters.city,
        locality: activeFilters.locality,
        minRent: activeFilters.minRent,
        maxRent: activeFilters.maxRent,
        propertyType: activeFilters.propertyType,
        sharingType: activeFilters.sharingType,
        genderPreference: activeFilters.genderPreference,
        furnishing: activeFilters.furnishing,
        foodAvailable: activeFilters.foodAvailable,
        amenities: activeFilters.amenityIds.join(','),
        sort: activeFilters.sort,
        page: activeFilters.page,
        limit: 9,
      });
      setListings(data.listings);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadListings(appliedFilters);
  }, [appliedFilters]);

  function updateDraft(patch) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  function toggleAmenity(amenityId) {
    setFilters((prev) => {
      const exists = prev.amenityIds.includes(amenityId);
      return {
        ...prev,
        amenityIds: exists
          ? prev.amenityIds.filter((id) => id !== amenityId)
          : [...prev.amenityIds, amenityId],
      };
    });
  }

  function applyFilters() {
    setAppliedFilters({ ...filters, page: 1 });
    setShowFiltersMobile(false);
  }

  function resetFilters() {
    setFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
  }

  function handleSortChange(sort) {
    setFilters((prev) => ({ ...prev, sort, page: 1 }));
    setAppliedFilters((prev) => ({ ...prev, sort, page: 1 }));
  }

  function goToPage(page) {
    setAppliedFilters((prev) => ({ ...prev, page }));
  }

  return (
    <div className="container">
      <div className={styles.searchSection}>
        <SearchBar
          filters={filters}
          onChange={updateDraft}
          onSearch={applyFilters}
        />
      </div>

      <button
        type="button"
        className={`btn ${styles.mobileFilterToggle}`}
        onClick={() => setShowFiltersMobile((prev) => !prev)}
      >
        <SlidersHorizontal size={16} />
        {showFiltersMobile ? 'Hide filters' : 'Show filters'}
      </button>

      <div className={styles.layout}>
        <div className={showFiltersMobile ? '' : styles.sidebarHidden}>
          <FilterSidebar
            filters={filters}
            amenities={amenities}
            onChange={updateDraft}
            onToggleAmenity={toggleAmenity}
            onApply={applyFilters}
            onReset={resetFilters}
          />
        </div>

        <section>
          <div className={styles.resultsHeader}>
            <p className={styles.countText}>
              {loading ? 'Searching listings...' : `${pagination.total} listing${pagination.total === 1 ? '' : 's'} found`}
            </p>
            <select
              aria-label="Sort listings"
              className={styles.sortSelect}
              value={appliedFilters.sort}
              onChange={(e) => handleSortChange(e.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="rent_asc">Rent: Low to High</option>
              <option value="rent_desc">Rent: High to Low</option>
            </select>
          </div>

          {loading && <StateMessage type="loading" title="Loading listings..." />}

          {!loading && error && (
            <StateMessage
              type="error"
              title="Could not load listings"
              message={error}
              action={
                <button
                  type="button"
                  className="btn"
                  onClick={() => loadListings(appliedFilters)}
                >
                  Retry
                </button>
              }
            />
          )}

          {!loading && !error && listings.length === 0 && (
            <StateMessage
              type="empty"
              title="No matching listings"
              message="Try adjusting your filters or searching a different locality."
              action={
                <button type="button" className="btn" onClick={resetFilters}>
                  Reset filters
                </button>
              }
            />
          )}

          {!loading && !error && listings.length > 0 && (
            <>
              <div className={styles.grid}>
                {listings.map((item) => (
                  <ListingCard key={item.id} listing={item} />
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <div className={styles.pagination}>
                  <button
                    type="button"
                    className="btn"
                    disabled={pagination.page <= 1}
                    onClick={() => goToPage(pagination.page - 1)}
                  >
                    Previous
                  </button>
                  <span className={styles.pageInfo}>
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <button
                    type="button"
                    className="btn"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => goToPage(pagination.page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
