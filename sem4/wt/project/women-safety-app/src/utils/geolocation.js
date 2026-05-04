/**
 * Wraps the Geolocation API in a Promise for async/await usage.
 */

export function getCurrentPosition(options = {}) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      resolve,
      reject,
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
        ...options,
      }
    );
  });
}

export function coordsFromPosition(position) {
  const { latitude, longitude } = position.coords;
  return { latitude, longitude };
}

/** Triggers device vibration when supported (e.g. mobile). */
export function vibrateSOS(pattern = [200, 100, 200, 100, 400]) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}
