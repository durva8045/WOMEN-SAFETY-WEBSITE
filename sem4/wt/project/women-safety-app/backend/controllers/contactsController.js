/**
 * CRUD for emergency contacts (in-memory).
 */
import { contacts, randomUUID, nowIso } from '../utils/store.js';
import { validateContactBody } from '../utils/validation.js';

export function getContacts(_req, res, next) {
  try {
    res.json({ success: true, data: contacts });
  } catch (err) {
    next(err);
  }
}

export function createContact(req, res, next) {
  try {
    const check = validateContactBody(req.body, false);
    if (!check.ok) {
      return res.status(400).json({ success: false, message: check.error });
    }
    const t = nowIso();
    const item = {
      id: randomUUID(),
      name: req.body.name.trim(),
      phone: req.body.phone.trim(),
      createdAt: t,
      updatedAt: t,
    };
    contacts.push(item);
    res.status(201).json({ success: true, message: 'Contact created.', data: item });
  } catch (err) {
    next(err);
  }
}

export function updateContact(req, res, next) {
  try {
    const { id } = req.params;
    const idx = contacts.findIndex((c) => c.id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Contact not found.' });
    }

    const check = validateContactBody(req.body, true);
    if (!check.ok) {
      return res.status(400).json({ success: false, message: check.error });
    }

    const prev = contacts[idx];
    const nextName = req.body.name !== undefined ? req.body.name.trim() : prev.name;
    const nextPhone = req.body.phone !== undefined ? req.body.phone.trim() : prev.phone;

    if (!nextName || !nextPhone) {
      return res.status(400).json({
        success: false,
        message: 'name and phone must be non-empty when provided.',
      });
    }

    const updated = {
      ...prev,
      name: nextName,
      phone: nextPhone,
      updatedAt: nowIso(),
    };
    contacts[idx] = updated;
    res.json({ success: true, message: 'Contact updated.', data: updated });
  } catch (err) {
    next(err);
  }
}

export function deleteContact(req, res, next) {
  try {
    const { id } = req.params;
    const idx = contacts.findIndex((c) => c.id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Contact not found.' });
    }
    const [removed] = contacts.splice(idx, 1);
    res.json({ success: true, message: 'Contact deleted.', data: removed });
  } catch (err) {
    next(err);
  }
}
