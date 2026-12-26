const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /\d/g;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const WASTE_TYPES = ["Organic", "Recyclable", "Mixed", "Residual"];
const REPORT_STATUSES = ["Pending", "Under review", "Resolved"];
const USER_ROLES = ["resident", "admin"];
const LANGUAGES = ["en", "ne"];
const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function parseWard(ward) {
  if (typeof ward === "number" && Number.isInteger(ward) && ward >= 1 && ward <= 6) {
    return ward;
  }
  if (typeof ward === "string") {
    const match = ward.trim().match(/^(?:ward\s*)?([1-6])$/i);
    if (match) {
      return Number(match[1]);
    }
  }
  return null;
}

export function validateRegister(body) {
  const { name, email, phone, ward, password, confirmPassword } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (typeof phone !== "string" || (phone.match(PHONE_DIGITS_REGEX)?.length ?? 0) < 7) {
    return "Valid phone number is required";
  }
  if (parseWard(ward) === null) {
    return "Ward must be between 1 and 6";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (!/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    return "Password must include at least one number and one symbol";
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return "Passwords do not match";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}

export function validateProfileUpdate(body) {
  const { name, phone, ward, alertMinutes, language } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (
    typeof phone !== "string" ||
    (phone.match(PHONE_DIGITS_REGEX)?.length ?? 0) < 7
  ) {
    return "Valid phone number is required";
  }
  if (parseWard(ward) === null) {
    return "Ward must be between 1 and 6";
  }
  const alertNum = Number(alertMinutes);
  if (!Number.isInteger(alertNum) || alertNum < 5 || alertNum > 60) {
    return "Alert reminder must be between 5 and 60 minutes";
  }
  if (!LANGUAGES.includes(language)) {
    return "Language must be en or ne";
  }
  return null;
}

export function validateReport(body) {
  const { ward, address, wasteType, missedDate, description } = body ?? {};
  if (parseWard(ward) === null) {
    return "Ward must be between 1 and 6";
  }
  if (typeof address !== "string" || address.trim().length < 3) {
    return "Address or landmark must be at least 3 characters";
  }
  if (!WASTE_TYPES.includes(wasteType)) {
    return "Waste type must be Organic, Recyclable, Mixed, or Residual";
  }
  if (typeof missedDate !== "string" || !DATE_REGEX.test(missedDate.trim())) {
    return "Missed date must be a valid YYYY-MM-DD date";
  }
  if (typeof description !== "string" || description.trim().length < 5) {
    return "Description must be at least 5 characters";
  }
  return null;
}

export function validateReportStatus(body) {
  const { status, latestUpdate } = body ?? {};
  if (!REPORT_STATUSES.includes(status)) {
    return "Status must be Pending, Under review, or Resolved";
  }
  if (latestUpdate !== undefined && typeof latestUpdate !== "string") {
    return "Latest update must be text";
  }
  return null;
}

export function validateSchedule(body) {
  const { ward, routeName, dayOfWeek, wasteType, pickupTime, truckCode } =
    body ?? {};
  if (parseWard(ward) === null) {
    return "Ward must be between 1 and 6";
  }
  if (typeof routeName !== "string" || routeName.trim().length < 3) {
    return "Route name must be at least 3 characters";
  }
  if (!DAYS_OF_WEEK.includes(dayOfWeek)) {
    return "Select a valid day of the week";
  }
  if (!WASTE_TYPES.includes(wasteType)) {
    return "Waste type must be Organic, Recyclable, Mixed, or Residual";
  }
  if (typeof pickupTime !== "string" || pickupTime.trim().length < 3) {
    return "Pickup time is required";
  }
  if (typeof truckCode !== "string" || truckCode.trim().length < 3) {
    return "Truck code is required";
  }
  return null;
}

export function validateAdminUpdateUser(body) {
  const { name, email, phone, ward, role } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (
    typeof phone !== "string" ||
    (phone.match(PHONE_DIGITS_REGEX)?.length ?? 0) < 7
  ) {
    return "Valid phone number is required";
  }
  if (parseWard(ward) === null) {
    return "Ward must be between 1 and 6";
  }
  if (!USER_ROLES.includes(role)) {
    return "Role must be resident or admin";
  }
  return null;
}

export function validateAdminCreateUser(body) {
  const baseErr = validateAdminUpdateUser(body);
  if (baseErr) return baseErr;

  const { password } = body ?? {};
  if (typeof password !== "string" || password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (!/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    return "Password must include at least one number and one symbol";
  }
  return null;
}
