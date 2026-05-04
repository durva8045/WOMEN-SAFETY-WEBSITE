/**
 * POST /api/sos — log coords to console, return success JSON (simulation).
 */
import { validateCoordinates } from '../utils/validation.js';

export function postSos(req, res, next) {
  try {
    const check = validateCoordinates(req.body);
    if (!check.ok) {
      return res.status(400).json({ success: false, message: check.error });
    }

    const { latitude, longitude } = req.body;
    console.log('[SOS SIMULATION] Emergency received at:', { latitude, longitude, at: new Date().toISOString() });

    return res.json({
      message: 'Emergency alert sent successfully',
      location: { lat: latitude, lng: longitude },
    });
  } catch (err) {
    next(err);
  }
}
