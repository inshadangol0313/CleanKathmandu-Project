const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
