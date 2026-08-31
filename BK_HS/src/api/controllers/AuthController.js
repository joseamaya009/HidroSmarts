const { RegisterUserRequest } = require('../../core/application/dtos/requests/RegisterUserRequest');
const { LoginRequest } = require('../../core/application/dtos/requests/LoginRequest');
const { AuthResponse } = require('../../core/application/dtos/responses/AuthResponse');

class AuthController {
  constructor({ registerUser, loginUser, tokenService }) {
    this.registerUser = registerUser;
    this.loginUser = loginUser;
    this.tokenService = tokenService;
  }

  async register(req, res) {
    const input = RegisterUserRequest.fromRequest(req.body);
    const userId = await this.registerUser.execute(input);
    res.status(201).json({ data: AuthResponse.fromToken(userId, this.tokenService.issue(userId)) });
  }

  async login(req, res) {
    const input = LoginRequest.fromRequest(req.body);
    const result = await this.loginUser.execute({ ...input, sourceIp: req.ip });
    res.json({ data: AuthResponse.fromToken(result.userId, this.tokenService.issue(result.userId)) });
  }
}

module.exports = { AuthController };
