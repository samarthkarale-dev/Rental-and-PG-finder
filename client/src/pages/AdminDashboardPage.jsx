import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  fetchAdminListings,
  fetchAdminReports,
  fetchAdminStats,
  fetchAdminUsers,
  updateAdminListingStatus,
  updateAdminReportStatus,
  updateAdminUserStatus,
} from '../services/adminService';
import { formatDate, formatLabel, formatRupees } from '../utils/formatters';
import { StateMessage } from '../components/StateMessage';
import { StatusBadge } from '../components/StatusBadge';
import styles from './AdminDashboardPage.module.css';

export function AdminDashboardPage() {
  const { user: currentUser } = useAuth();
  const [tab, setTab] = useState('listings');
  const [stats, setStats] = useState(null);
  const [listings, setListings] = useState([]);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadAll() {
    setLoading(true);
    setError('');
    try {
      const [statsRes, listingsRes, usersRes, reportsRes] = await Promise.all([
        fetchAdminStats(),
        fetchAdminListings(),
        fetchAdminUsers(),
        fetchAdminReports(),
      ]);
      setStats(statsRes.stats);
      setListings(listingsRes.listings);
      setUsers(usersRes.users);
      setReports(reportsRes.reports);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleListingDecision(id, status) {
    let reason = '';
    if (status === 'rejected') {
      reason = window.prompt('Optional rejection reason:') || '';
    }
    try {
      await updateAdminListingStatus(id, status, reason);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleUser(targetUser) {
    try {
      await updateAdminUserStatus(targetUser.id, !targetUser.is_active);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleReportDecision(id, status) {
    const note = window.prompt('Optional admin note:') || '';
    try {
      await updateAdminReportStatus(id, status, note);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1 className={styles.title}>Admin Panel</h1>
      <p className={styles.subtitle}>
        Review listings, manage user accounts, and handle reported properties.
      </p>

      {stats && (
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Total users</span>
            <span className={styles.statValue}>{stats.totalUsers}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Pending listings</span>
            <span className={styles.statValue}>{stats.pendingListings}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Approved listings</span>
            <span className={styles.statValue}>{stats.approvedListings}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Pending reports</span>
            <span className={styles.statValue}>{stats.pendingReports}</span>
          </div>
        </div>
      )}

      <div className={styles.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'listings'}
          className={`${styles.tab} ${tab === 'listings' ? styles.tabActive : ''}`}
          onClick={() => setTab('listings')}
        >
          Listings ({listings.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'users'}
          className={`${styles.tab} ${tab === 'users' ? styles.tabActive : ''}`}
          onClick={() => setTab('users')}
        >
          Users ({users.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'reports'}
          className={`${styles.tab} ${tab === 'reports' ? styles.tabActive : ''}`}
          onClick={() => setTab('reports')}
        >
          Reports ({reports.length})
        </button>
      </div>

      {loading && <StateMessage type="loading" title="Loading admin data..." />}

      {!loading && error && (
        <StateMessage
          type="error"
          title="Could not load admin data"
          message={error}
          action={<button type="button" className="btn" onClick={loadAll}>Retry</button>}
        />
      )}

      {!loading && !error && tab === 'listings' && (
        listings.length === 0 ? (
          <StateMessage type="empty" title="No listings found" />
        ) : (
          <div className={styles.list}>
            {listings.map((item) => (
              <article key={item.id} className={styles.rowCard}>
                <div>
                  <Link to={`/listings/${item.id}`} className={styles.rowTitle}>
                    {item.title}
                  </Link>
                  <p className={styles.meta}>
                    {formatRupees(item.rent)}/mo · {item.locality}, {item.city} · Owner: {item.owner_name}
                  </p>
                  <StatusBadge status={item.approval_status} />
                  {item.rejection_reason && (
                    <p className={styles.meta} style={{ marginTop: '6px', color: 'var(--color-danger)' }}>
                      Reason: {item.rejection_reason}
                    </p>
                  )}
                </div>

                <div className={styles.actions}>
                  {item.approval_status !== 'approved' && (
                    <button
                      type="button"
                      className="btn btnPrimary"
                      onClick={() => handleListingDecision(item.id, 'approved')}
                    >
                      Approve
                    </button>
                  )}
                  {item.approval_status !== 'rejected' && (
                    <button
                      type="button"
                      className="btn btnDanger"
                      onClick={() => handleListingDecision(item.id, 'rejected')}
                    >
                      Reject
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )
      )}

      {!loading && !error && tab === 'users' && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item.id}>
                  <td>{item.full_name}</td>
                  <td>{item.email}</td>
                  <td>{formatLabel(item.role)}</td>
                  <td>
                    <StatusBadge
                      status={item.is_active ? 'available' : 'unavailable'}
                      label={item.is_active ? 'Active' : 'Disabled'}
                    />
                  </td>
                  <td>
                    {item.id === currentUser?.id ? (
                      <span className={styles.meta}>You</span>
                    ) : (
                      <button
                        type="button"
                        className={item.is_active ? 'btn btnDanger' : 'btn'}
                        onClick={() => handleToggleUser(item)}
                      >
                        {item.is_active ? 'Disable' : 'Enable'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && tab === 'reports' && (
        reports.length === 0 ? (
          <StateMessage type="empty" title="No reports submitted" />
        ) : (
          <div className={styles.list}>
            {reports.map((item) => (
              <article key={item.id} className={styles.rowCard}>
                <div>
                  <Link to={`/listings/${item.listing_id}`} className={styles.rowTitle}>
                    {item.listing_title}
                  </Link>
                  <p className={styles.meta}>
                    {item.reason} · Reported by {item.reporter_name} on {formatDate(item.created_at)}
                  </p>
                  {item.details && <p className={styles.meta}>{item.details}</p>}
                  <StatusBadge status={item.status} />
                </div>

                {item.status === 'pending' && (
                  <div className={styles.actions}>
                    <button
                      type="button"
                      className="btn btnPrimary"
                      onClick={() => handleReportDecision(item.id, 'reviewed')}
                    >
                      Mark Reviewed
                    </button>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => handleReportDecision(item.id, 'dismissed')}
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )
      )}
    </div>
  );
}
