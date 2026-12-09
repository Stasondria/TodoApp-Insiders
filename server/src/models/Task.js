const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Task = sequelize.define('Task', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: '' },
  status: {
    type: DataTypes.ENUM('todo', 'in progress', 'done'),
    allowNull: false,
    defaultValue: 'todo',
  },
});

module.exports = Task;
