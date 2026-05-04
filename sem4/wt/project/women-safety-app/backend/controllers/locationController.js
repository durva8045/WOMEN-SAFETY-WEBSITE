/**
 * POST /api/location — echo coordinates + timestamp (simulation).
 */
import { validateCoordinates } from '../utils/validation.js';

export function postLocation(req, res, next) {
  try {
    const check = validateCoordinates(req.body);
    if (!check.ok) {
      return res.status(400).json({ success: false, message: check.error });
    }

    const { latitude, longitude } = req.body;
    return res.json({
      success: true,
      message: 'Location recorded (simulation).',
      trackedAt: new Date().toISOString(),
      latitude,
      longitude,
    });
  } catch (err) {
    next(err);
  }
}
