const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    'postgres://localeats_app:localeats_pass@localhost:5432/localeats'
});

/**
 * Executes a database callback inside a PostgreSQL transaction with
 * `SET LOCAL app.current_user_id` bound to the authenticated user's UUID.
 *
 * This guarantees PostgreSQL Row-Level Security (RLS) policies evaluate
 * `current_app_user_id()` accurately for every query without leaking
 * session state across pooled connections.
 */
async function withRlsContext(userId, callback) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    if (userId) {
      await client.query(`SELECT set_config('app.current_user_id', $1, true)`, [
        String(userId)
      ]);
    } else {
      await client.query(`SELECT set_config('app.current_user_id', '', true)`);
    }
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

module.exports = {
  pool,
  withRlsContext
};
