const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const makeToken = (user) =>
  jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password || password.length < 6) {
    return res.status(400).json({ message: 'Потрібні email і пароль (мін. 6 символів)' });
  }
  const exists = await User.findOne({ where: { email } });
  if (exists) return res.status(409).json({ message: 'Такий email вже зареєстровано' });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hash });
  res.status(201).json({ token: makeToken(user), user: { id: user.id, email: user.email } });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  const ok = user && (await bcrypt.compare(password || '', user.password));
  if (!ok) return res.status(401).json({ message: 'Невірний email або пароль' });

  res.json({ token: makeToken(user), user: { id: user.id, email: user.email } });
});

module.exports = router;
