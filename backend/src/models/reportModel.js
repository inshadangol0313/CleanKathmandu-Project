import pool from "../config/db.js";

export async function createReportsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS missed_reports (
      id SERIAL PRIMARY KEY,
      resident_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      reporter_name VARCHAR(100) NOT NULL,
      ward INTEGER NOT NULL CHECK (ward BETWEEN 1 AND 6),
      address VARCHAR(255) NOT NULL,
      waste_type VARCHAR(30) NOT NULL
        CHECK (waste_type IN ('Organic', 'Recyclable', 'Mixed', 'Residual')),
      missed_date DATE NOT NULL,
      description TEXT NOT NULL,
      photo_name VARCHAR(255),
      photo_preview TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'Pending'
        CHECK (status IN ('Pending', 'Under review', 'Resolved')),
      latest_update TEXT NOT NULL DEFAULT 'Report submitted and queued for ward review.',
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function seedReports() {
  const result = await pool.query(
    "SELECT COUNT(*)::int AS count FROM missed_reports",
  );
  if (result.rows[0].count > 0) return;

  await pool.query(
    `INSERT INTO missed_reports
      (resident_id, reporter_name, ward, address, waste_type, missed_date, description, status, latest_update)
     VALUES
      (NULL, 'Ryu Tamang', 4, 'Near Nepal Rastra Bank, Baluwatar', 'Residual', '2026-10-05', 'The morning truck skipped our lane near the main gate.', 'Under review', 'Ward team notified · 05 Oct, 8:15 AM'),
      (NULL, 'Sita Gurung', 2, 'Lazimpat Chowk, Lane 3', 'Organic', '2026-10-06', 'Organic bins were kept outside by 7:00 AM but no truck arrived.', 'Pending', 'Awaiting ward route assignment.'),
      (NULL, 'Ramesh Shrestha', 3, 'Near Temple Chowk, Maharajgunj', 'Mixed', '2026-10-04', 'Missed afternoon pickup on the inner road.', 'Pending', 'Awaiting ward route assignment.'),
      (NULL, 'Anita Karki', 4, 'Baluwatar Road, Ward 4', 'Recyclable', '2026-10-02', 'Dry recyclables bag was left uncollected after rain.', 'Resolved', 'Collected on follow-up · 02 Oct, 11:20 AM')`,
  );
}

const SELECT_WITH_CODE = `
  SELECT
    id,
    'CK-' || LPAD(id::text, 4, '0') AS tracking_code,
    resident_id,
    reporter_name,
    ward,
    address,
    waste_type,
    TO_CHAR(missed_date, 'YYYY-MM-DD') AS missed_date,
    description,
    photo_name,
    photo_preview,
    status,
    latest_update,
    created_at,
    updated_at
  FROM missed_reports
`;

export async function findAll({ residentId, ward, status, search } = {}) {
  const conditions = [];
  const values = [];

  if (residentId !== undefined) {
    values.push(residentId);
    conditions.push(`resident_id = $${values.length}`);
  }
  if (ward !== undefined && ward !== null && ward !== "") {
    values.push(Number(ward));
    conditions.push(`ward = $${values.length}`);
  }
  if (typeof status === "string" && status.trim() && status !== "All") {
    values.push(status.trim());
    conditions.push(`status = $${values.length}`);
  }
  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    const idx = values.length;
    conditions.push(
      `(LOWER('CK-' || LPAD(id::text, 4, '0')) LIKE $${idx}
        OR LOWER(address) LIKE $${idx}
        OR LOWER(description) LIKE $${idx}
        OR LOWER(reporter_name) LIKE $${idx}
        OR LOWER(waste_type) LIKE $${idx})`,
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `${SELECT_WITH_CODE} ${where} ORDER BY created_at DESC, id DESC`,
    values,
  );
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query(`${SELECT_WITH_CODE} WHERE id = $1`, [id]);
  return result.rows[0];
}

export async function create({
  residentId,
  reporterName,
  ward,
  address,
  wasteType,
  missedDate,
  description,
  photoName = null,
  photoPreview = null,
}) {
  const inserted = await pool.query(
    `INSERT INTO missed_reports
      (resident_id, reporter_name, ward, address, waste_type, missed_date, description, photo_name, photo_preview)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id`,
    [
      residentId,
      reporterName,
      ward,
      address,
      wasteType,
      missedDate,
      description,
      photoName,
      photoPreview,
    ],
  );
  return findById(inserted.rows[0].id);
}

export async function updateDetails(
  id,
  { ward, address, wasteType, missedDate, description, photoName, photoPreview },
) {
  await pool.query(
    `UPDATE missed_reports
     SET ward = $1,
         address = $2,
         waste_type = $3,
         missed_date = $4,
         description = $5,
         photo_name = COALESCE($6, photo_name),
         photo_preview = COALESCE($7, photo_preview),
         updated_at = NOW()
     WHERE id = $8`,
    [
      ward,
      address,
      wasteType,
      missedDate,
      description,
      photoName ?? null,
      photoPreview ?? null,
      id,
    ],
  );
  return findById(id);
}

export async function updateStatus(id, { status, latestUpdate }) {
  await pool.query(
    `UPDATE missed_reports
     SET status = $1,
         latest_update = $2,
         updated_at = NOW()
     WHERE id = $3`,
    [status, latestUpdate, id],
  );
  return findById(id);
}

export async function remove(id) {
  const existing = await findById(id);
  if (!existing) return null;
  await pool.query("DELETE FROM missed_reports WHERE id = $1", [id]);
  return existing;
}

export async function getStats() {
  const totals = await pool.query(`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'Pending')::int AS pending,
      COUNT(*) FILTER (WHERE status = 'Under review')::int AS under_review,
      COUNT(*) FILTER (WHERE status = 'Resolved')::int AS resolved
    FROM missed_reports
  `);

  const byWardResult = await pool.query(`
    SELECT ward, COUNT(*)::int AS count
    FROM missed_reports
    GROUP BY ward
    ORDER BY ward
  `);

  const byWardMap = new Map(byWardResult.rows.map((r) => [r.ward, r.count]));
  const byWard = [1, 2, 3, 4, 5, 6].map((ward) => ({
    ward,
    label: `W${ward}`,
    count: byWardMap.get(ward) ?? 0,
  }));

  return {
    ...totals.rows[0],
    byWard,
  };
}
