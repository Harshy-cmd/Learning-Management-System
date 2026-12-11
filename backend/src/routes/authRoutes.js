import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { createUser, getUserByEmail, sanitizeUser } from '../data/mockStore.js';
import { authenticate, signAuthToken } from '../middleware/auth.js';
import { validateLoginInput, validateRegisterInput } from '../validators/validation.js';

const router = Router();

router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body || {};
  const validation = validateRegisterInput({ name, email, password, role });

  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  try {
    const user = createUser({ name, email, password, role });
    const token = signAuthToken(user);
    res.status(201).json({ token, user });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const validation = validateLoginInput({ email, password });

  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  const user = getUserByEmail(email.trim());
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  if (user.isActive === false) {
    return res.status(403).json({ message: 'Account is deactivated. Please contact an administrator.' });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = signAuthToken(user);
  res.json({ token, user: sanitizeUser(user) });
});

router.post('/admin/login', async (req, res) => {
  const { email, password } = req.body || {};
  const validation = validateLoginInput({ email, password });

  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  const user = getUserByEmail(email.trim());
  if (!user) {
    return res.status(401).json({ message: 'Invalid admin credentials' });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ message: 'Invalid admin credentials' });
  }

  if (user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin privileges required for this portal' });
  }

  if (user.isActive === false) {
    return res.status(403).json({ message: 'Admin account is deactivated' });
  }

  const token = signAuthToken(user);
  res.json({ token, user: sanitizeUser(user) });
});

router.post('/logout', authenticate, (req, res) => {
  res.json({ loggedOut: true, message: 'Logged out successfully' });
});

router.get('/me', authenticate, (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});

export default router;
