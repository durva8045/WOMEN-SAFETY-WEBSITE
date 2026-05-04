/**
 * Simulated auth: plain-text password in memory (demo only).
 */
import { users, randomUUID, nowIso } from '../utils/store.js';
import { validateRegisterBody, validateLoginBody } from '../utils/validation.js';

export function register(req, res, next) {
  try {
    const check = validateRegisterBody(req.body);
    if (!check.ok) {
      return res.status(400).json({ success: false, message: check.error });
    }

    const { name, email, password } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email === normalizedEmail)) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const user = {
      id: randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      createdAt: nowIso(),
    };
    users.push(user);

    return res.status(201).json({
      success: true,
      message: 'Registration successful (simulation).',
      user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt },
    });
  } catch (err) {
    next(err);
  }
}

export function login(req, res, next) {
  try {
    const check = validateLoginBody(req.body);
    if (!check.ok) {
      return res.status(400).json({ success: false, message: check.error });
    }

    const { email, password } = req.body;
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(
      (u) => u.email === normalizedEmail && u.password === password
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    return res.json({
      success: true,
      message: 'Login successful (simulation — no token issued).',
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    next(err);
  }
}
