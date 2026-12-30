import { apiRequest } from './api';

export function fetchSavedListings() {
  return apiRequest('/saved');
}

export function saveListing(listingId) {
  return apiRequest(`/saved/${listingId}`, { method: 'POST' });
}

export function unsaveListing(listingId) {
  return apiRequest(`/saved/${listingId}`, { method: 'DELETE' });
}
