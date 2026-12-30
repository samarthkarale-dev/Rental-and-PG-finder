import { Link } from 'react-router-dom';
import { StateMessage } from '../components/StateMessage';

export function NotFoundPage() {
  return (
    <div className="container">
      <StateMessage
        type="empty"
        title="Page not found"
        message="The page you requested does not exist."
        action={
          <Link to="/" className="btn btnPrimary">
            Back to listings
          </Link>
        }
      />
    </div>
  );
}
