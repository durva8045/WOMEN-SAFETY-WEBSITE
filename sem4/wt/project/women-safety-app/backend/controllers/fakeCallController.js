/**
 * GET /api/fake-call — optional payload for incoming-call UI.
 */
export function getFakeCall(_req, res, next) {
  try {
    res.json({
      name: 'Mom',
      number: 'Incoming...',
    });
  } catch (err) {
    next(err);
  }
}
