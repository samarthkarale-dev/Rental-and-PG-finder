import { apiRequest } from './api';

export function fetchListingReviews(listingId) {
  return apiRequest(`/listings/${listingId}/reviews`);
}

export function createReview(listingId, payload) {
  return apiRequest(`/listings/${listingId}/reviews`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateReview(id, payload) {
  return apiRequest(`/reviews/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteReview(id) {
  return apiRequest(`/reviews/${id}`, {
    method: 'DELETE',
  });
}
