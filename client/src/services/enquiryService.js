import { apiRequest } from './api';

export function sendEnquiry(payload) {
  return apiRequest('/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchSentEnquiries() {
  return apiRequest('/enquiries/sent');
}

export function fetchReceivedEnquiries() {
  return apiRequest('/enquiries/received');
}

export function replyToEnquiry(id, reply) {
  return apiRequest(`/enquiries/${id}/reply`, {
    method: 'PATCH',
    body: JSON.stringify({ reply }),
  });
}
