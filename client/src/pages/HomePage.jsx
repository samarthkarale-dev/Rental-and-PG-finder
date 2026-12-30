import { Link } from 'react-router-dom';
import { StateMessage } from '../components/StateMessage';

export function HomePage() {
  return (
    <div className="container">
      <StateMessage
        type="empty"
        title="Search & filter feed coming in Phase 4"
        message="Login or register as an owner to manage listings and upload photos right now."
        action={
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            <Link to="/register" className="btn btnPrimary">
              Register
            </Link>
            <Link to="/login" className="btn">
              Login
            </Link>
          </div>
        }
      />
    </div>
  );
}
