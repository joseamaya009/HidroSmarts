const { pool, withTransaction } = require('../../../../infrastructure/db');
const { AuthRepository } = require('../../../application/ports/repositories/AuthRepository');

class PostgresAuthRepository extends AuthRepository {
  async register({ username, email, fullName, passwordHash }) {
    return withTransaction(null, async (client) => {
      const created = await client.query('SELECT user_account.fn_register_user($1::varchar, $2::varchar) AS user_id', [username, email]);
      const userId = created.rows[0].user_id;
      await client.query("SELECT set_config('app.user_id', $1, true)", [userId]);
      await client.query('SELECT user_account.fn_set_password_hash($1::uuid, $2::text, NULL, FALSE)', [userId, passwordHash]);
      await client.query(`INSERT INTO user_account.user_profile (user_account_id, full_name) VALUES ($1::uuid, $2::varchar)`, [userId, fullName]);
      return userId;
    });
  }

  async findCredentials(login) {
    const result = await pool.query('SELECT * FROM user_account.fn_get_credential_for_login($1::varchar)', [login]);
    return result.rows[0] || null;
  }

  async recordLoginFailure(userId, sourceIp) {
    await pool.query('SELECT user_account.fn_record_login_failure($1::uuid, $2::varchar)', [userId, sourceIp]);
  }

  async resetLoginAttempts(userId) {
    await pool.query('SELECT user_account.fn_reset_login_attempts($1::uuid)', [userId]);
  }
}

module.exports = { PostgresAuthRepository };
