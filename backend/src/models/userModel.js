import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(20) NOT NULL,
      ward INTEGER CHECK (ward BETWEEN 1 AND 6),
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'resident'
        CHECK (role IN ('resident', 'admin')),
      alert_minutes INTEGER NOT NULL DEFAULT 20,
      language VARCHAR(5) NOT NULL DEFAULT 'en'
        CHECK (language IN ('en', 'ne')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

const PUBLIC_COLUMNS =
  "id, name, email, phone, ward, role, alert_minutes, language, created_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser({ name, email, phone, ward, passwordHash }) {
  const result = await pool.query(
    `INSERT INTO users (name, email, phone, ward, password_hash)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, phone, ward, passwordHash],
  );
  return result.rows[0];
}
