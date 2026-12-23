const jwt = require('jsonwebtoken');

const JWT_SECRET =
  process.env.JWT_SECRET || 'localeats-super-secret-jwt-key-change-in-production';

function signUserToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      fullName: user.full_name || user.fullName
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({
      error: 'Authentication required. Please sign in to access LocalEats.'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = {
      id: decoded.sub,
      email: decoded.email,
      fullName: decoded.fullName
    };
    return next();
  } catch (err) {
    return res.status(401).json({
      error: 'Invalid or expired session token. Please log in again.'
    });
  }
}

module.exports = {
  signUserToken,
  requireAuth
};
