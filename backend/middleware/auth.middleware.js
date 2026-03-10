const jwt = require('jsonwebtoken');

const authenticate = async (req, res, next) => {
  try {
    res.set("Cache-Control", "no-store");

    let token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    if (token.startsWith('Bearer ')) {
      token = token.slice(7);
    }

    const secret = process.env.JWT_SECRET;
    const decoded = jwt.verify(token, secret);

    req.user = { userId: decoded.userId };

    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = { authenticate };
