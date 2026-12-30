import { useEffect, useState } from 'react';
import { Bookmark, Flag, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchSavedListings, saveListing, unsaveListing } from '../services/savedService';
import { sendEnquiry } from '../services/enquiryService';
import { submitReport } from '../services/reportService';
import styles from '../pages/ListingDetailsPage.module.css';

export function TenantActionsCard({ listingId }) {
  const { user } = useAuth();
  const isTenant = user?.role === 'tenant';

  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');
  const [enquiryNote, setEnquiryNote] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [reason, setReason] = useState('Incorrect rent or deposit');
  const [reportDetails, setReportDetails] = useState('');
  const [reportNote, setReportNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isTenant) return;
    fetchSavedListings()
      .then((data) => {
        setSaved(data.listings.some((item) => item.id === Number(listingId)));
      })
      .catch(() => {});
  }, [isTenant, listingId]);

  if (!isTenant) return null;

  async function toggleSave() {
    setError('');
    try {
      if (saved) {
        await unsaveListing(listingId);
        setSaved(false);
      } else {
        await saveListing(listingId);
        setSaved(true);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleEnquiry(event) {
    event.preventDefault();
    setError('');
    setEnquiryNote('');
    try {
      await sendEnquiry({ listingId: Number(listingId), message });
      setMessage('');
      setEnquiryNote('Enquiry sent. Check "Enquiries" for the owner reply.');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleReport(event) {
    event.preventDefault();
    setError('');
    setReportNote('');
    try {
      await submitReport({
        listingId: Number(listingId),
        reason,
        details: reportDetails,
      });
      setReportDetails('');
      setReportOpen(false);
      setReportNote('Report submitted for admin review.');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className={styles.card}>
      <button type="button" className="btn" style={{ width: '100%' }} onClick={toggleSave}>
        <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
        {saved ? 'Saved' : 'Save listing'}
      </button>

      <form onSubmit={handleEnquiry} style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label htmlFor="enquiry-msg" className={styles.factLabel}>
          Send an enquiry to the owner
        </label>
        <textarea
          id="enquiry-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about availability, bills, or visiting time..."
          style={{ width: '100%', padding: '8px', border: '1px solid var(--color-border)', borderRadius: '4px' }}
          required
        />
        <button type="submit" className="btn btnPrimary">
          <Send size={15} />
          Send Enquiry
        </button>
      </form>

      {enquiryNote && (
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--color-success)' }}>
          {enquiryNote}
        </p>
      )}
      {reportNote && (
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--color-success)' }}>
          {reportNote}
        </p>
      )}
      {error && (
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--color-danger)' }}>
          {error}
        </p>
      )}

      <div style={{ marginTop: '16px', borderTop: '1px solid var(--color-border)', paddingTop: '12px' }}>
        <button
          type="button"
          className="btn"
          style={{ width: '100%' }}
          onClick={() => setReportOpen((prev) => !prev)}
        >
          <Flag size={15} />
          {reportOpen ? 'Cancel report' : 'Report listing'}
        </button>

        {reportOpen && (
          <form onSubmit={handleReport} style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="report-reason" className={styles.factLabel}>Reason</label>
            <select
              id="report-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              style={{ padding: '8px', border: '1px solid var(--color-border)', borderRadius: '4px' }}
            >
              <option value="Incorrect rent or deposit">Incorrect rent or deposit</option>
              <option value="Fake or misleading photos">Fake or misleading photos</option>
              <option value="Property already rented">Property already rented</option>
              <option value="Wrong locality or address">Wrong locality or address</option>
              <option value="Other">Other</option>
            </select>
            <textarea
              rows={2}
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              placeholder="Optional details..."
              style={{ padding: '8px', border: '1px solid var(--color-border)', borderRadius: '4px' }}
            />
            <button type="submit" className="btn btnDanger">
              Submit Report
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
