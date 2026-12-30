import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Upload } from 'lucide-react';
import {
  createListing,
  deleteListingImage,
  fetchAmenities,
  fetchOwnerListingById,
  updateListing,
  uploadListingImages,
} from '../services/listingService';
import { todayIso } from '../utils/formatters';
import { StateMessage } from '../components/StateMessage';
import styles from './ListingFormPage.module.css';

const INITIAL_FORM = {
  title: '',
  description: '',
  propertyType: 'pg',
  sharingType: 'double',
  genderPreference: 'any',
  furnishing: 'furnished',
  foodAvailable: 'none',
  rent: '',
  deposit: '',
  city: '',
  locality: '',
  address: '',
  availableFrom: todayIso(),
  isAvailable: true,
  amenityIds: [],
};

export function ListingFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [amenities, setAmenities] = useState([]);
  const [images, setImages] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [details, setDetails] = useState([]);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError('');
      try {
        const amenityData = await fetchAmenities();
        setAmenities(amenityData.amenities);

        if (isEditing) {
          const listingData = await fetchOwnerListingById(id);
          const item = listingData.listing;
          setForm({
            title: item.title,
            description: item.description,
            propertyType: item.property_type,
            sharingType: item.sharing_type,
            genderPreference: item.gender_preference,
            furnishing: item.furnishing,
            foodAvailable: item.food_available,
            rent: String(item.rent),
            deposit: String(item.deposit),
            city: item.city,
            locality: item.locality,
            address: item.address,
            availableFrom: item.available_from.slice(0, 10),
            isAvailable: Boolean(item.is_available),
            amenityIds: item.amenities.map((a) => a.id),
          });
          setImages(item.images || []);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id, isEditing]);

  function toggleAmenity(amenityId) {
    setForm((prev) => {
      const exists = prev.amenityIds.includes(amenityId);
      return {
        ...prev,
        amenityIds: exists
          ? prev.amenityIds.filter((item) => item !== amenityId)
          : [...prev.amenityIds, amenityId],
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setDetails([]);

    try {
      const payload = {
        ...form,
        rent: Number(form.rent),
        deposit: Number(form.deposit || 0),
      };

      if (isEditing) {
        await updateListing(id, payload);
        navigate('/owner/dashboard');
      } else {
        const data = await createListing(payload);
        if (selectedFiles.length > 0) {
          await uploadListingImages(data.listing.id, selectedFiles);
        }
        navigate('/owner/dashboard');
      }
    } catch (err) {
      setError(err.message);
      setDetails(err.details || []);
    } finally {
      setSaving(false);
    }
  }

  async function handleUploadMore() {
    if (!isEditing || selectedFiles.length === 0) return;
    setUploading(true);
    setError('');
    try {
      const data = await uploadListingImages(id, selectedFiles);
      setImages((prev) => [...prev, ...data.images]);
      setSelectedFiles([]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteImage(imageId) {
    try {
      await deleteListingImage(id, imageId);
      setImages((prev) => prev.filter((img) => img.id !== imageId));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <div className="container">
        <StateMessage type="loading" title="Loading form..." />
      </div>
    );
  }

  return (
    <div className="container">
      <div className={styles.wrapper}>
        <h1 className={styles.title}>{isEditing ? 'Edit Listing' : 'Add New Listing'}</h1>
        <p className={styles.subtitle}>
          Provide accurate rent, deposit, and locality details to help tenants compare.
        </p>

        {error && (
          <div className={styles.errorBox} role="alert">
            <strong>{error}</strong>
            {details.length > 0 && (
              <ul>
                {details.map((msg) => (
                  <li key={msg}>{msg}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <form className={styles.card} onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.label} htmlFor="title">Listing title</label>
              <input id="title" className={styles.input} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="propertyType">Property type</label>
              <select id="propertyType" className={styles.input} value={form.propertyType} onChange={(e) => setForm({ ...form, propertyType: e.target.value })}>
                <option value="pg">PG</option>
                <option value="room">Room</option>
                <option value="flat">Flat</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="sharingType">Sharing type</label>
              <select id="sharingType" className={styles.input} value={form.sharingType} onChange={(e) => setForm({ ...form, sharingType: e.target.value })}>
                <option value="single">Single</option>
                <option value="double">Double</option>
                <option value="triple">Triple</option>
                <option value="entire">Entire Flat / Room</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="genderPreference">Gender preference</label>
              <select id="genderPreference" className={styles.input} value={form.genderPreference} onChange={(e) => setForm({ ...form, genderPreference: e.target.value })}>
                <option value="any">Any</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="furnishing">Furnishing</label>
              <select id="furnishing" className={styles.input} value={form.furnishing} onChange={(e) => setForm({ ...form, furnishing: e.target.value })}>
                <option value="furnished">Furnished</option>
                <option value="semi_furnished">Semi-Furnished</option>
                <option value="unfurnished">Unfurnished</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="foodAvailable">Food availability</label>
              <select id="foodAvailable" className={styles.input} value={form.foodAvailable} onChange={(e) => setForm({ ...form, foodAvailable: e.target.value })}>
                <option value="none">Not provided</option>
                <option value="optional">Optional</option>
                <option value="included">Included in rent</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="availableFrom">Available from</label>
              <input id="availableFrom" type="date" className={styles.input} value={form.availableFrom} onChange={(e) => setForm({ ...form, availableFrom: e.target.value })} required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="rent">Monthly rent (₹)</label>
              <input id="rent" type="number" min="500" className={styles.input} value={form.rent} onChange={(e) => setForm({ ...form, rent: e.target.value })} required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="deposit">Security deposit (₹)</label>
              <input id="deposit" type="number" min="0" className={styles.input} value={form.deposit} onChange={(e) => setForm({ ...form, deposit: e.target.value })} required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="city">City</label>
              <input id="city" className={styles.input} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Pune" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="locality">Locality</label>
              <input id="locality" className={styles.input} value={form.locality} onChange={(e) => setForm({ ...form, locality: e.target.value })} placeholder="Kothrud" required />
            </div>

            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.label} htmlFor="address">Full address</label>
              <input id="address" className={styles.input} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
            </div>

            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.label} htmlFor="description">Description</label>
              <textarea id="description" rows={4} className={styles.input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </div>

            <div className={`${styles.field} ${styles.full}`}>
              <span className={styles.label}>Amenities</span>
              <div className={styles.amenitiesGrid}>
                {amenities.map((amenity) => (
                  <label key={amenity.id} className={styles.checkboxRow}>
                    <input
                      type="checkbox"
                      checked={form.amenityIds.includes(amenity.id)}
                      onChange={() => toggleAmenity(amenity.id)}
                    />
                    {amenity.name}
                  </label>
                ))}
              </div>
            </div>

            <div className={`${styles.field} ${styles.full}`}>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={form.isAvailable}
                  onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                />
                Currently available for tenants
              </label>
            </div>

            {!isEditing && (
              <div className={`${styles.field} ${styles.full}`}>
                <label className={styles.label} htmlFor="new-photos">
                  Photos (JPG, PNG, WebP — max 5 MB each, up to 5)
                </label>
                <input
                  id="new-photos"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(e) => setSelectedFiles(Array.from(e.target.files || []).slice(0, 5))}
                />
              </div>
            )}
          </div>

          <div className={styles.actions}>
            <button type="submit" className="btn btnPrimary" disabled={saving}>
              {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Submit Listing'}
            </button>
            <Link to="/owner/dashboard" className="btn">
              Cancel
            </Link>
          </div>
        </form>

        {isEditing && (
          <section className={styles.card}>
            <h2 className={styles.label}>Photos ({images.length}/5)</h2>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '8px', flexWrap: 'wrap' }}>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
              />
              <button
                type="button"
                className="btn"
                onClick={handleUploadMore}
                disabled={uploading || selectedFiles.length === 0}
              >
                <Upload size={15} />
                {uploading ? 'Uploading...' : 'Upload Selected'}
              </button>
            </div>

            {images.length > 0 && (
              <div className={styles.imageGrid}>
                {images.map((img) => (
                  <div key={img.id} className={styles.imageTile}>
                    <img src={img.file_path} alt="Listing photo" />
                    <button
                      type="button"
                      className={styles.removeImgBtn}
                      onClick={() => handleDeleteImage(img.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
