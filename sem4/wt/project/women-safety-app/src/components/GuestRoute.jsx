import { Navigate, Outlet } from 'react-router-dom';
import { getSession } from '../utils/storage';

/** Sends logged-in users away from login/register screens. */
export default function GuestRoute() {
  const session = getSession();
  if (session?.loggedIn) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
