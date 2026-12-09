const User = require('./User');
const Task = require('./Task');

// Один користувач має багато завдань
User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' });
Task.belongsTo(User, { foreignKey: 'userId' });

module.exports = { User, Task };
