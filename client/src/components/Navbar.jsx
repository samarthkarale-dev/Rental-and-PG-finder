import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Home, LogOut, PlusSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          <Home size={20} className={styles.brandIcon} />
          <span>Rental &amp; PG Finder</span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to="/" className={linkClass} end>
            Listings
          </NavLink>

          {user?.role === 'tenant' && (
            <>
              <NavLink to="/saved" className={linkClass}>
                Saved
              </NavLink>
              <NavLink to="/enquiries" className={linkClass}>
                Enquiries
              </NavLink>
            </>
          )}

          {user?.role === 'owner' && (
            <>
              <NavLink to="/owner/dashboard" className={linkClass}>
                My Listings
              </NavLink>
              <NavLink to="/enquiries" className={linkClass}>
                Enquiries
              </NavLink>
              <Link to="/owner/listings/new" className="btn btnPrimary">
                <PlusSquare size={16} />
                Add Listing
              </Link>
            </>
          )}

          {user?.role === 'admin' && (
            <NavLink to="/admin" className={linkClass}>
              Admin Panel
            </NavLink>
          )}

          {!user ? (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
              <Link to="/register" className="btn btnPrimary">
                Register
              </Link>
            </>
          ) : (
            <>
              <span className={styles.userTag}>{user.fullName}</span>
              <button type="button" className="btn" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
