const jwt = require('jsonwebtoken');
const { getEnv } = require('../../../config/env');

class JwtTokenService {
  issue(userId) {
    const config = getEnv().jwt;
    return jwt.sign({ sub: userId }, config.secret, { expiresIn: config.expiresIn, issuer: config.issuer });
  }

  verify(token) {
    const config = getEnv().jwt;
    return jwt.verify(token, config.secret, { issuer: config.issuer });
  }
}

module.exports = { JwtTokenService };
