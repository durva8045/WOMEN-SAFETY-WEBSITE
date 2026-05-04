/**
 * Incident reports in memory.
 */
import { reports, randomUUID, nowIso } from '../utils/store.js';
import { validateReportBody } from '../utils/validation.js';

export function createReport(req, res, next) {
  try {
    const check = validateReportBody(req.body);
    if (!check.ok) {
      return res.status(400).json({ success: false, message: check.error });
    }

    const { description, location } = req.body;
    const item = {
      id: randomUUID(),
      description: description.trim(),
      location: location != null && String(location).trim() ? String(location).trim() : '',
      createdAt: nowIso(),
    };
    reports.push(item);
    res.status(201).json({
      success: true,
      message: 'Report submitted successfully (simulation).',
      data: item,
    });
  } catch (err) {
    next(err);
  }
}

export function getReports(_req, res, next) {
  try {
    res.json({ success: true, data: reports });
  } catch (err) {
    next(err);
  }
}
