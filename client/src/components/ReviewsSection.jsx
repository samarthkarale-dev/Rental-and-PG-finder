import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  createReview,
  deleteReview,
  fetchListingReviews,
  updateReview,
} from '../services/reviewService';
import { formatDate } from '../utils/formatters';
import styles from './ReviewsSection.module.css';

export function ReviewsSection({ listingId }) {
  const { user } = useAuth();
  const isTenant = user?.role === 'tenant';

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(null);
  const [reviewCount, setReviewCount] = useState(0);
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function loadReviews() {
    try {
      const data = await fetchListingReviews(listingId);
      setReviews(data.reviews);
      setAverageRating(data.averageRating);
      setReviewCount(data.reviewCount);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadReviews();
  }, [listingId]);

  const ownReview = user ? reviews.find((r) => r.tenant_id === user.id) : null;

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const payload = { rating: Number(rating), comment };
      if (editingId) {
        await updateReview(editingId, payload);
      } else {
        await createReview(listingId, payload);
      }
      setComment('');
      setRating('5');
      setEditingId(null);
      await loadReviews();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(review) {
    setEditingId(review.id);
    setRating(String(review.rating));
    setComment(review.comment);
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete your review?')) return;
    try {
      await deleteReview(id);
      if (editingId === id) {
        setEditingId(null);
        setComment('');
      }
      await loadReviews();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Reviews ({reviewCount})</h2>
        {averageRating !== null && (
          <span className={styles.summary}>
            <Star size={15} />
            {averageRating} / 5
          </span>
        )}
      </div>

      {isTenant && (!ownReview || editingId) && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="review-rating" className={styles.label}>
              Your rating
            </label>
            <select
              id="review-rating"
              className={styles.input}
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Average</option>
              <option value="2">2 - Below average</option>
              <option value="1">1 - Poor</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="review-comment" className={styles.label}>
              Comment
            </label>
            <textarea
              id="review-comment"
              rows={3}
              className={styles.input}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share honest feedback about the room, locality, or owner."
              required
            />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="submit" className="btn btnPrimary" disabled={submitting}>
              {submitting ? 'Saving...' : editingId ? 'Update Review' : 'Post Review'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setEditingId(null);
                  setComment('');
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {!isTenant && error && <p className={styles.error}>{error}</p>}

      {reviews.length === 0 ? (
        <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '14px' }}>
          No reviews yet.
        </p>
      ) : (
        <div className={styles.list}>
          {reviews.map((review) => (
            <article key={review.id} className={styles.reviewItem}>
              <div className={styles.reviewMeta}>
                <span>
                  <span className={styles.author}>{review.tenant_name}</span> · {formatDate(review.created_at)}
                </span>
                <span className={styles.summary}>
                  <Star size={14} />
                  {review.rating}/5
                </span>
              </div>
              <p className={styles.comment}>{review.comment}</p>
              {user?.id === review.tenant_id && editingId !== review.id && (
                <div className={styles.reviewActions}>
                  <button type="button" className="btn" onClick={() => startEdit(review)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btnDanger"
                    onClick={() => handleDelete(review.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
