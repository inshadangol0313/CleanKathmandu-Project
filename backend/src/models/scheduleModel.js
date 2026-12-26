import pool from "../config/db.js";

export async function createScheduleTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS pickup_schedules (
      id SERIAL PRIMARY KEY,
      ward INTEGER NOT NULL CHECK (ward BETWEEN 1 AND 6),
      route_name VARCHAR(100) NOT NULL,
      day_of_week VARCHAR(20) NOT NULL
        CHECK (day_of_week IN ('Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday')),
      waste_type VARCHAR(30) NOT NULL
        CHECK (waste_type IN ('Organic', 'Recyclable', 'Mixed', 'Residual')),
      pickup_time VARCHAR(20) NOT NULL,
      truck_code VARCHAR(20) NOT NULL,
      notice_text TEXT NOT NULL DEFAULT '',
      guideline_path TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS schedule_subscriptions (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      schedule_id INTEGER NOT NULL REFERENCES pickup_schedules(id) ON DELETE CASCADE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, schedule_id)
    )
  `);
}

export async function seedSchedules() {
  const result = await pool.query(
    "SELECT COUNT(*)::int AS count FROM pickup_schedules",
  );
  if (result.rows[0].count > 0) return;

  await pool.query(
    `INSERT INTO pickup_schedules
      (ward, route_name, day_of_week, waste_type, pickup_time, truck_code, notice_text)
     VALUES
      (1, 'Naxal · Route A', 'Monday', 'Organic', '7:15 AM', 'KTM-01', 'Keep kitchen scraps in the green bin before 7:00 AM.'),
      (1, 'Naxal · Route A', 'Thursday', 'Recyclable', '7:15 AM', 'KTM-01', 'Rinse dry plastics, paper, and cans before pickup.'),
      (2, 'Lazimpat · Route A', 'Wednesday', 'Organic', '7:00 AM', 'KTM-02', 'Morning truck arrives near Lazimpat Chowk first.'),
      (2, 'Lazimpat · Route A', 'Saturday', 'Mixed', '7:30 AM', 'KTM-02', 'Sealed non-recyclable residual bags only.'),
      (3, 'Maharajgunj · Route A', 'Wednesday', 'Organic', '7:00 AM', 'KTM-03', '20-minute arrival alert enabled for Route A stops.'),
      (3, 'Maharajgunj · Route A', 'Thursday', 'Recyclable', '7:00 AM', 'KTM-03', 'Cardboard boxes must be flattened.'),
      (4, 'Baluwatar · Route', 'Wednesday', 'Organic', '7:35 AM', 'KTM-04', 'Truck passes Nepal Rastra Bank lane at 7:25 AM.'),
      (4, 'Baluwatar · Route', 'Thursday', 'Recyclable', '7:35 AM', 'KTM-04', 'Dry recyclables collected from main gate collection point.'),
      (5, 'Handigaun · Route A', 'Tuesday', 'Recyclable', '7:20 AM', 'KTM-05', 'Keep glass bottles separated in a sturdy box.'),
      (6, 'Boudha · Route A', 'Friday', 'Organic', '6:45 AM', 'KTM-06', 'Early morning collection along Stupa perimeter lane.')`,
  );
}

function publicSchedule(row) {
  if (!row) return null;
  const { guideline_path, ...rest } = row;
  return {
    ...rest,
    has_guideline: Boolean(guideline_path),
  };
}

export async function findAll({ userId = null, ward, wasteType, search } = {}) {
  const conditions = [];
  const values = [userId];

  if (ward !== undefined && ward !== null && ward !== "") {
    values.push(Number(ward));
    conditions.push(`s.ward = $${values.length}`);
  }
  if (typeof wasteType === "string" && wasteType.trim() && wasteType !== "All") {
    values.push(wasteType.trim());
    conditions.push(`s.waste_type = $${values.length}`);
  }
  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    const idx = values.length;
    conditions.push(
      `(LOWER(s.route_name) LIKE $${idx}
        OR LOWER(s.day_of_week) LIKE $${idx}
        OR LOWER(s.truck_code) LIKE $${idx}
        OR LOWER(s.notice_text) LIKE $${idx})`,
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT
       s.*,
       COUNT(sub_all.id)::int AS subscriber_count,
       BOOL_OR(sub_me.user_id IS NOT NULL) AS subscribed
     FROM pickup_schedules s
     LEFT JOIN schedule_subscriptions sub_all ON sub_all.schedule_id = s.id
     LEFT JOIN schedule_subscriptions sub_me
       ON sub_me.schedule_id = s.id AND sub_me.user_id = $1
     ${where}
     GROUP BY s.id
     ORDER BY s.ward ASC, s.id ASC`,
    values,
  );

  return result.rows.map(publicSchedule);
}

export async function findById(id, { includePath = false } = {}) {
  const result = await pool.query(
    "SELECT * FROM pickup_schedules WHERE id = $1",
    [id],
  );
  const row = result.rows[0];
  if (!row) return null;
  return includePath ? row : publicSchedule(row);
}

export async function create({
  ward,
  routeName,
  dayOfWeek,
  wasteType,
  pickupTime,
  truckCode,
  noticeText = "",
}) {
  const result = await pool.query(
    `INSERT INTO pickup_schedules
      (ward, route_name, day_of_week, waste_type, pickup_time, truck_code, notice_text)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [ward, routeName, dayOfWeek, wasteType, pickupTime, truckCode, noticeText],
  );
  return { ...publicSchedule(result.rows[0]), subscriber_count: 0, subscribed: false };
}

export async function update(
  id,
  { ward, routeName, dayOfWeek, wasteType, pickupTime, truckCode, noticeText = "" },
) {
  const result = await pool.query(
    `UPDATE pickup_schedules
     SET ward = $1,
         route_name = $2,
         day_of_week = $3,
         waste_type = $4,
         pickup_time = $5,
         truck_code = $6,
         notice_text = $7,
         updated_at = NOW()
     WHERE id = $8
     RETURNING *`,
    [ward, routeName, dayOfWeek, wasteType, pickupTime, truckCode, noticeText, id],
  );
  return result.rows[0] ? publicSchedule(result.rows[0]) : null;
}

export async function setGuideline(id, guidelinePath) {
  const result = await pool.query(
    `UPDATE pickup_schedules
     SET guideline_path = $1,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [guidelinePath, id],
  );
  return result.rows[0] ? publicSchedule(result.rows[0]) : null;
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM pickup_schedules WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0] ?? null;
}

export async function subscribe(userId, scheduleId) {
  await pool.query(
    `INSERT INTO schedule_subscriptions (user_id, schedule_id)
     VALUES ($1, $2)`,
    [userId, scheduleId],
  );
}

export async function unsubscribe(userId, scheduleId) {
  const result = await pool.query(
    `DELETE FROM schedule_subscriptions
     WHERE user_id = $1 AND schedule_id = $2
     RETURNING id`,
    [userId, scheduleId],
  );
  return result.rowCount > 0;
}

export async function listSubscribers(scheduleId) {
  const result = await pool.query(
    `SELECT u.id, u.name, u.email, u.phone, u.ward, u.avatar_path
     FROM schedule_subscriptions s
     JOIN users u ON u.id = s.user_id
     WHERE s.schedule_id = $1
     ORDER BY s.created_at DESC`,
    [scheduleId],
  );
  return result.rows;
}
