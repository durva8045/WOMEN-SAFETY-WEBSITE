/**
 * Register after all routes. Catches next(err).
 */
export function errorHandler(err, _req, res, _next) {
  console.error('[API Error]', err);
  const status = err.status && Number.isInteger(err.status) ? err.status : 500;
  const message =
    status === 500 ? 'Internal server error.' : err.message || 'Something went wrong.';
  res.status(status).json({ success: false, message });
}

export function httpError(status, message) {
  const e = new Error(message);
  e.status = status;
  return e;
}
