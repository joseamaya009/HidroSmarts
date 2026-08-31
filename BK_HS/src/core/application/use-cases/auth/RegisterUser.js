class RegisterUser {
  constructor({ authRepository, passwordHasher }) {
    this.authRepository = authRepository;
    this.passwordHasher = passwordHasher;
  }

  async execute({ username, email, password, fullName }) {
    const normalizedUsername = this.required(username, 'username', 4).toLowerCase();
    const normalizedEmail = this.required(email, 'email').toLowerCase();
    const normalizedPassword = this.required(password, 'password', 8);
    const normalizedFullName = this.required(fullName || normalizedUsername, 'fullName');
    const passwordHash = await this.passwordHasher.hash(normalizedPassword);
    return this.authRepository.register({ username: normalizedUsername, email: normalizedEmail, fullName: normalizedFullName, passwordHash });
  }

  required(value, field, min = 1) {
    if (typeof value !== 'string' || value.trim().length < min) {
      const error = new Error(`${field} es obligatorio`);
      error.status = 400;
      throw error;
    }
    return value.trim();
  }
}

module.exports = { RegisterUser };
