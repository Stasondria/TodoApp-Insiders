const router = require('express').Router();
const auth = require('../middleware/auth');
const { Task } = require('../models');

const STATUSES = ['todo', 'in progress', 'done'];

router.use(auth); // усі маршрути нижче — тільки для авторизованих

// GET /api/tasks?status=todo — список (з фільтром за статусом)
router.get('/', async (req, res) => {
  const where = { userId: req.userId };
  if (req.query.status) {
    if (!STATUSES.includes(req.query.status)) {
      return res.status(400).json({ message: 'Невірний статус' });
    }
    where.status = req.query.status;
  }
  const tasks = await Task.findAll({ where, order: [['createdAt', 'DESC']] });
  res.json(tasks);
});

// POST /api/tasks — створити
router.post('/', async (req, res) => {
  const { title, description, status } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ message: 'Назва обовʼязкова' });
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ message: 'Невірний статус' });
  }
  const task = await Task.create({ title: title.trim(), description, status, userId: req.userId });
  res.status(201).json(task);
});

// PUT /api/tasks/:id — оновити
router.put('/:id', async (req, res) => {
  const task = await Task.findOne({ where: { id: req.params.id, userId: req.userId } });
  if (!task) return res.status(404).json({ message: 'Завдання не знайдено' });

  const { title, description, status } = req.body;
  if (title !== undefined && !title.trim()) {
    return res.status(400).json({ message: 'Назва не може бути порожньою' });
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    return res.status(400).json({ message: 'Невірний статус' });
  }
  await task.update({
    ...(title !== undefined && { title: title.trim() }),
    ...(description !== undefined && { description }),
    ...(status !== undefined && { status }),
  });
  res.json(task);
});

// DELETE /api/tasks/:id — видалити
router.delete('/:id', async (req, res) => {
  const deleted = await Task.destroy({ where: { id: req.params.id, userId: req.userId } });
  if (!deleted) return res.status(404).json({ message: 'Завдання не знайдено' });
  res.status(204).end();
});

module.exports = router;
