class RegisterUserRequest {
  constructor({ username, email, password, fullName }) {
    this.username = username;
    this.email = email;
    this.password = password;
    this.fullName = fullName;
  }

  static fromRequest(body = {}) {
    return new RegisterUserRequest({
      username: body.username,
      email: body.email,
      password: body.password,
      fullName: body.fullName
    });
  }
}

module.exports = { RegisterUserRequest };
