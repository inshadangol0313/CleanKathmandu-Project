const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /\d/g;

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
