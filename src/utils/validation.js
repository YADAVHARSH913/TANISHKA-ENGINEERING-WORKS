export function normalizePhoneInput(value) {
  let digits = value.replace(/\D/g, '');

  if (digits.length > 10) {
    if (digits.startsWith('91') && digits.length >= 12) {
      digits = digits.slice(2, 12);
    } else if (digits.startsWith('0')) {
      digits = digits.slice(1, 11);
    } else {
      digits = digits.slice(0, 10);
    }
  }

  return digits.slice(0, 10);
}

export function validateQuoteForm({ name, phone, details }) {
  const errors = {};
  const trimmedName = name.trim();

  if (!trimmedName) {
    errors.name = 'Full name is required.';
  } else if (trimmedName.length < 3) {
    errors.name = 'Please enter at least 3 characters.';
  } else if (!/^[\p{L}\s.'-]{3,}$/u.test(trimmedName)) {
    errors.name = 'Please enter a valid name (letters and spaces only).';
  }

  const p = phone.trim();
  if (!p) {
    errors.phone = 'Mobile number is required.';
  } else if (!/^[6-9]\d{9}$/.test(p)) {
    errors.phone =
      'Enter a valid 10-digit Indian mobile number (must start with 6, 7, 8, or 9).';
  }

  const d = details.trim();
  if (!d) {
    errors.details = 'Job description is required.';
  } else if (d.length < 15) {
    errors.details =
      'Please provide additional detail (minimum 15 characters) to help us prepare your quote.';
  }

  return errors;
}