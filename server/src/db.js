const { Sequelize } = require('sequelize');

// Якщо задано DATABASE_URL — підключаємось до PostgreSQL, інакше SQLite-файл.
const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, { logging: false })
  : new Sequelize({ dialect: 'sqlite', storage: './database.sqlite', logging: false });

module.exports = sequelize;
