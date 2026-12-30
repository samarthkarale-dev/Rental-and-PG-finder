import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { StateMessage } from './StateMessage';

export function ProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '32px' }}>
        <StateMessage type="loading" title="Checking your session..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="container" style={{ paddingTop: '32px' }}>
        <StateMessage
          type="error"
          title="Access denied"
          message="Your account role does not have permission to open this page."
        />
      </div>
    );
  }

  return children;
}
