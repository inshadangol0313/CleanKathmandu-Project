import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createReportsTable, seedReports } from "../models/reportModel.js";
import { createScheduleTables, seedSchedules } from "../models/scheduleModel.js";
import { seedAdmin } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createReportsTable();
  await createScheduleTables();
  await seedAdmin();
  await seedReports();
  await seedSchedules();
}
