const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const makeToken = (user) =>
  jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// Email приводимо до нижнього регістру, щоб Test@a.com і test@a.com були одним акаунтом
const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || '');

  if (!email) return res.status(400).json({ message: 'Введіть email' });
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ message: 'Невірний формат email, наприклад name@example.com' });
  }
  if (!password) return res.status(400).json({ message: 'Введіть пароль' });
  if (password.length < 6) {
    return res.status(400).json({ message: 'Пароль закороткий, потрібно мінімум 6 символів' });
  }

  const exists = await User.findOne({ where: { email } });
  if (exists) {
    return res.status(409).json({ message: 'Користувач з таким email вже існує. Спробуйте увійти' });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hash });
  res.status(201).json({ token: makeToken(user), user: { id: user.id, email: user.email } });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || '');

  if (!email || !password) {
    return res.status(400).json({ message: 'Введіть email і пароль' });
  }

  const user = await User.findOne({ where: { email } });
  const ok = user && (await bcrypt.compare(password, user.password));
  if (!ok) return res.status(401).json({ message: 'Невірний email або пароль' });

  res.json({ token: makeToken(user), user: { id: user.id, email: user.email } });
});

module.exports = router;
