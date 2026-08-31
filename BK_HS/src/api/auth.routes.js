const router = require('express').Router();
const { asyncHandler } = require('../shared/http');
const { RegisterUser } = require('../core/application/use-cases/auth/RegisterUser');
const { LoginUser } = require('../core/application/use-cases/auth/LoginUser');
const { PostgresAuthRepository } = require('../core/infrastructure/repositories/postgres/PostgresAuthRepository');
const { BcryptPasswordHasher } = require('../core/infrastructure/security/BcryptPasswordHasher');
const { JwtTokenService } = require('../core/infrastructure/security/JwtTokenService');
const { AuthController } = require('./controllers/AuthController');

const authRepository = new PostgresAuthRepository();
const passwordHasher = new BcryptPasswordHasher();
const authController = new AuthController({
  registerUser: new RegisterUser({ authRepository, passwordHasher }),
  loginUser: new LoginUser({ authRepository, passwordHasher }),
  tokenService: new JwtTokenService()
});

router.post('/register', asyncHandler((req, res) => authController.register(req, res)));
router.post('/login', asyncHandler((req, res) => authController.login(req, res)));

module.exports = router;
