import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getSession } from '../utils/storage';

/**
 * Redirects to login if there is no active session in LocalStorage.
 */
export default function ProtectedRoute() {
  const location = useLocation();
  const session = getSession();

  if (!session?.loggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
