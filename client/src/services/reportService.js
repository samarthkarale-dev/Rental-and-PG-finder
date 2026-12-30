import { apiRequest } from './api';

export function submitReport(payload) {
  return apiRequest('/reports', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
