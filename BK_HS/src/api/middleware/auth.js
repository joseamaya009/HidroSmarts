const { JwtTokenService } = require('../../core/infrastructure/security/JwtTokenService');

const tokenService = new JwtTokenService();

function authenticate(req, _res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    const error = new Error('Se requiere un token Bearer');
    error.status = 401;
    return next(error);
  }
  try {
    const payload = tokenService.verify(token);
    req.user = { id: payload.sub };
    return next();
  } catch (_error) {
    const error = new Error('Token inválido o expirado');
    error.status = 401;
    return next(error);
  }
}

module.exports = { authenticate };
