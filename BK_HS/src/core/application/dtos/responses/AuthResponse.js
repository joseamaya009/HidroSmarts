class AuthResponse {
  static fromToken(userId, accessToken) {
    return { userId, accessToken };
  }
}

module.exports = { AuthResponse };
