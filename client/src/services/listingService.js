import { apiRequest } from './api';

export function fetchPublicListings(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  return apiRequest(`/listings${qs ? `?${qs}` : ''}`);
}

export function fetchListingById(id) {
  return apiRequest(`/listings/${id}`);
}

export function fetchAmenities() {
  return apiRequest('/listings/amenities');
}

export function fetchMyListings() {
  return apiRequest('/listings/owner/mine');
}

export function fetchOwnerListingById(id) {
  return apiRequest(`/listings/owner/${id}`);
}

export function createListing(payload) {
  return apiRequest('/listings', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateListing(id, payload) {
  return apiRequest(`/listings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteListing(id) {
  return apiRequest(`/listings/${id}`, {
    method: 'DELETE',
  });
}

export function uploadListingImages(id, files) {
  const formData = new FormData();
  for (const file of files) {
    formData.append('images', file);
  }
  return apiRequest(`/listings/${id}/images`, {
    method: 'POST',
    body: formData,
  });
}

export function deleteListingImage(listingId, imageId) {
  return apiRequest(`/listings/${listingId}/images/${imageId}`, {
    method: 'DELETE',
  });
}
