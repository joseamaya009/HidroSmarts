class AuthRepository {
  async register() { throw new Error('AuthRepository.register no implementado'); }

  async findCredentials() { throw new Error('AuthRepository.findCredentials no implementado'); }

  async recordLoginFailure() { throw new Error('AuthRepository.recordLoginFailure no implementado'); }

  async resetLoginAttempts() { throw new Error('AuthRepository.resetLoginAttempts no implementado'); }
}

module.exports = { AuthRepository };
