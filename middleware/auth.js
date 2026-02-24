const jwt = require('jsonwebtoken');
const SECRET_KEY = 'backend_exam_in_darshanuniversity';

function verifyToken(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.send({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    return res.send({ message: 'Invalid token' });
  }
}

function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.send({ message: 'User not authenticated' });
    }

    if (!allowedRoles.includes(req.user.role_name)) {
      return res.send({ message: 'Access denied. Insufficient permissions' });
    }

    next();
  };
}

module.exports = {
  verifyToken,
  authorizeRole,
  SECRET_KEY
};
