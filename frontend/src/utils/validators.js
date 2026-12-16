const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WASTE_TYPES = ["Organic", "Recyclable", "Mixed", "Residual"];

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}

export function validateRegister({
  name,
  email,
  phone,
  ward,
  password,
  confirmPassword,
  agreed,
}) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters";
  }
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7) {
    errors.phone = "Enter a valid phone number";
  }
  const wardNum = Number(ward);
  if (!Number.isInteger(wardNum) || wardNum < 1 || wardNum > 6) {
    errors.ward = "Please choose a ward (1–6)";
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  } else if (!/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    errors.password = "Include at least one number and one symbol";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!agreed) {
    errors.agreed = "You must agree to the Terms of Service and Privacy Policy";
  }
  return errors;
}

export function getPasswordStrength(password) {
  if (!password) return { score: 0, label: "8+ characters, a number and a symbol" };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Za-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: "Weak · Add 8+ chars, number & symbol" };
  if (score === 2) return { score: 2, label: "Fair · Add a number and a symbol" };
  if (score === 3) return { score: 3, label: "Good · Almost there" };
  return { score: 4, label: "Strong · 8+ characters, a number and a symbol" };
}

export function validateReport({ ward, address, wasteType, missedDate, description }) {
  const errors = {};
  const wardNum = Number(ward);
  if (!Number.isInteger(wardNum) || wardNum < 1 || wardNum > 6) {
    errors.ward = "Please select a ward (1–6)";
  }
  if (!address || address.trim().length < 3) {
    errors.address = "Address or landmark must be at least 3 characters";
  }
  if (!WASTE_TYPES.includes(wasteType)) {
    errors.wasteType = "Select a valid waste type";
  }
  if (!missedDate) {
    errors.missedDate = "Please select the missed pickup date";
  }
  if (!description || description.trim().length < 5) {
    errors.description = "Description must be at least 5 characters";
  }
  return errors;
}

export function validateAdminUser(
  { name, email, phone, ward, role, password },
  { requirePassword = false } = {},
) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters";
  }
  if (!email || !email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length < 7) {
    errors.phone = "Enter a valid phone number";
  }
  const wardNum = Number(ward);
  if (!Number.isInteger(wardNum) || wardNum < 1 || wardNum > 6) {
    errors.ward = "Please choose a ward (1–6)";
  }
  if (!["resident", "admin"].includes(role)) {
    errors.role = "Role must be resident or admin";
  }
  if (requirePassword) {
    if (!password || password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    } else if (password.length > 72) {
      errors.password = "Password must be at most 72 characters";
    } else if (!/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      errors.password = "Include at least one number and one symbol";
    }
  }
  return errors;
}
