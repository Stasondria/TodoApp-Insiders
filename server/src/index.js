require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./db');
require('./models');

if (!process.env.JWT_SECRET) {
  console.error('Задай JWT_SECRET у файлі .env');
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));

// Обробка непередбачених помилок
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Помилка сервера' });
});

const PORT = process.env.PORT || 4000;
sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
});
