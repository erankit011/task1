const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const generateVerificationToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

const generateJWT = (userId) => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

  return jwt.sign({ userId, jti: crypto.randomUUID() }, secret, {
    algorithm: 'HS256',
    expiresIn
  });
};

module.exports = { generateVerificationToken, generateJWT };
