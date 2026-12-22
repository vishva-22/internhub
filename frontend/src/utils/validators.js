// ============================================================
// Form Validation Helpers (Login, Register, Profile)
// ============================================================

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(String(value || '').trim());
}

export function validateLoginForm({ identifier, password }) {
  const errors = {};
  if (!String(identifier || '').trim()) {
    errors.identifier = 'Please enter your email address or username.';
  }
  if (!String(password || '').trim()) {
    errors.password = 'Please enter your password.';
  } else if (String(password).length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export function validateRegisterForm(values) {
  const errors = {};
  if (!String(values.fullName || '').trim()) {
    errors.fullName = 'Full name is required.';
  }
  if (!String(values.username || '').trim()) {
    errors.username = 'Username is required.';
  } else if (String(values.username).trim().length < 3) {
    errors.username = 'Username must be at least 3 characters.';
  } else if (/\s/.test(values.username)) {
    errors.username = 'Username cannot contain spaces.';
  }

  if (!String(values.email || '').trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Use at least 8 characters for your password.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!String(values.college || '').trim()) {
    errors.college = 'College or university name is required.';
  }
  if (!String(values.degree || '').trim()) {
    errors.degree = 'Degree or course is required.';
  }
  if (!String(values.branch || '').trim()) {
    errors.branch = 'Branch or specialization is required.';
  }
  if (!String(values.graduationYear || '').trim()) {
    errors.graduationYear = 'Graduation year is required.';
  } else {
    const yearNum = Number(values.graduationYear);
    if (!Number.isInteger(yearNum) || yearNum < 2018 || yearNum > 2032) {
      errors.graduationYear = 'Enter a graduation year between 2018 and 2032.';
    }
  }

  return errors;
}

export function validateForgotPassword(email) {
  if (!String(email || '').trim()) {
    return 'Please enter your registered email address.';
  }
  if (!isValidEmail(email)) {
    return 'Please enter a valid email address.';
  }
  return '';
}
