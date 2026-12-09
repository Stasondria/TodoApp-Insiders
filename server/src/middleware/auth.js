const jwt = require('jsonwebtoken');

// Перевіряє заголовок "Authorization: Bearer <token>" і кладе userId в req
module.exports = function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const [type, token] = header.split(' ');
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Потрібна авторизація' });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch {
    res.status(401).json({ message: 'Недійсний або прострочений токен' });
  }
};
