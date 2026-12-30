const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const ALLOWED_REGISTER_ROLES = ['tenant', 'owner'];

function validateRegister(body = {}) {
  const errors = [];
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const role = typeof body.role === 'string' ? body.role.trim().toLowerCase() : 'tenant';

  if (fullName.length < 2 || fullName.length > 100) {
    errors.push('Full name must be between 2 and 100 characters.');
  }

  if (!EMAIL_REGEX.test(email) || email.length > 120) {
    errors.push('Please provide a valid email address.');
  }

  if (!PHONE_REGEX.test(phone)) {
    errors.push('Please provide a valid 10-digit Indian mobile number.');
  }

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long.');
  }

  // Block public admin registration for security.
  if (!ALLOWED_REGISTER_ROLES.includes(role)) {
    errors.push('Role must be either tenant or owner.');
  }

  return {
    errors,
    data: { fullName, email, phone, password, role },
  };
}

function validateLogin(body = {}) {
  const errors = [];
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!EMAIL_REGEX.test(email)) {
    errors.push('Please provide a valid email address.');
  }

  if (!password) {
    errors.push('Password is required.');
  }

  return {
    errors,
    data: { email, password },
  };
}

module.exports = {
  validateRegister,
  validateLogin,
};
