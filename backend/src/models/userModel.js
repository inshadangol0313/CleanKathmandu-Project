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
      avatar_path TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT",
  );
}

const PUBLIC_COLUMNS =
  "id, name, email, phone, ward, role, alert_minutes, language, avatar_path, created_at";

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

export async function findAllUsers({ search, role } = {}) {
  const conditions = [];
  const values = [];

  if (typeof role === "string" && role.trim() && role !== "All") {
    values.push(role.trim());
    conditions.push(`role = $${values.length}`);
  }

  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    const idx = values.length;
    conditions.push(
      `(LOWER(name) LIKE $${idx} OR LOWER(email) LIKE $${idx} OR LOWER(phone) LIKE $${idx})`,
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ${where} ORDER BY id`,
    values,
  );
  return result.rows;
}

export async function updateRole(id, role) {
  const result = await pool.query(
    `UPDATE users SET role = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [role, id],
  );
  return result.rows[0];
}

export async function updateUserById(
  id,
  { name, email, phone, ward, role, avatarPath },
) {
  const result = await pool.query(
    `UPDATE users
     SET name = $1,
         email = $2,
         phone = $3,
         ward = $4,
         role = $5,
         avatar_path = COALESCE($6, avatar_path)
     WHERE id = $7
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, phone, ward, role, avatarPath ?? null, id],
  );
  return result.rows[0];
}

export async function updateProfileById(
  id,
  { name, phone, ward, alertMinutes, language },
) {
  const result = await pool.query(
    `UPDATE users
     SET name = $1,
         phone = $2,
         ward = $3,
         alert_minutes = $4,
         language = $5
     WHERE id = $6
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, phone, ward, alertMinutes, language, id],
  );
  return result.rows[0];
}

export async function setAvatar(id, avatarPath) {
  const result = await pool.query(
    `UPDATE users
     SET avatar_path = $1
     WHERE id = $2
     RETURNING ${PUBLIC_COLUMNS}`,
    [avatarPath, id],
  );
  return result.rows[0];
}

export async function deleteUserById(id) {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id],
  );
  return result.rows[0];
}

export async function upsertAdmin(name, email, phone, ward, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, phone, ward, password_hash, role)
     VALUES ($1, $2, $3, $4, $5, 'admin')
     ON CONFLICT (email) DO UPDATE SET role = 'admin'`,
    [name, email, phone, ward, passwordHash],
  );
}

export async function createUser({
  name,
  email,
  phone,
  ward,
  passwordHash,
  role = "resident",
  avatarPath = null,
}) {
  const result = await pool.query(
    `INSERT INTO users (name, email, phone, ward, password_hash, role, avatar_path)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, phone, ward, passwordHash, role, avatarPath],
  );
  return result.rows[0];
}
