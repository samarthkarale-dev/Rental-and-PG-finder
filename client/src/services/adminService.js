import { apiRequest } from './api';

export function fetchAdminStats() {
  return apiRequest('/admin/stats');
}

export function fetchAdminListings(status = '') {
  const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  return apiRequest(`/admin/listings${qs}`);
}

export function updateAdminListingStatus(id, status, rejectionReason = '') {
  return apiRequest(`/admin/listings/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, rejectionReason }),
  });
}

export function fetchAdminUsers() {
  return apiRequest('/admin/users');
}

export function updateAdminUserStatus(id, isActive) {
  return apiRequest(`/admin/users/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ isActive }),
  });
}

export function fetchAdminReports(status = '') {
  const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  return apiRequest(`/admin/reports${qs}`);
}

export function updateAdminReportStatus(id, status, adminNote = '') {
  return apiRequest(`/admin/reports/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, adminNote }),
  });
}
