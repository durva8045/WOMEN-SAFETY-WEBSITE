import { useEffect, useRef } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Header from './Header';

/**
 * Authenticated shell: fixed header, scrollable content, bottom navigation.
 */
export default function Layout() {
  const navigate = useNavigate();
  const lastShakeTime = useRef(0);

  useEffect(() => {
    // Shake detection
    const handleMotion = (event) => {
      const { accelerationIncludingGravity } = event;
      if (!accelerationIncludingGravity) return;
      
      const { x, y, z } = accelerationIncludingGravity;
      const acceleration = Math.sqrt(x*x + y*y + z*z);
      
      // Threshold for a heavy shake
      if (acceleration > 20) {
        const now = Date.now();
        // Debounce shake triggers by 2 seconds
        if (now - lastShakeTime.current > 2000) {
          lastShakeTime.current = now;
          navigate('/sos');
        }
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [navigate]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
