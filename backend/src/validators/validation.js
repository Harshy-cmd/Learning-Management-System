const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled'
];

export const VALID_ROLES = ['student', 'instructor', 'admin'];

export const isValidEmail = (email) =>
  typeof email === 'string' && EMAIL_REGEX.test(email.trim());

export const validateRegisterInput = ({ name, email, password, role }) => {
  const errors = {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long';
  }

  if (!isValidEmail(email)) {
    errors.email = 'Please provide a valid email address';
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    errors.password = 'Password must be at least 6 characters long';
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'Password must contain at least one letter and one number';
  }

  if (role && !['student', 'instructor'].includes(role)) {
    errors.role = 'Role must be student or instructor';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    message: Object.values(errors)[0] || ''
  };
};

export const validateLoginInput = ({ email, password }) => {
  const errors = {};

  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!password || typeof password !== 'string' || password.trim().length === 0) {
    errors.password = 'Password is required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    message: Object.values(errors)[0] || ''
  };
};

export const validateProfileUpdateInput = ({ name, email, phone, bio }) => {
  const errors = {};

  if (name !== undefined && (typeof name !== 'string' || name.trim().length < 2)) {
    errors.name = 'Name must be at least 2 characters long';
  }

  if (email !== undefined && !isValidEmail(email)) {
    errors.email = 'Please provide a valid email address';
  }

  if (phone !== undefined && phone !== '' && (typeof phone !== 'string' || phone.trim().length < 7)) {
    errors.phone = 'Please provide a valid phone number';
  }

  if (bio !== undefined && typeof bio === 'string' && bio.length > 500) {
    errors.bio = 'Bio must be 500 characters or fewer';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    message: Object.values(errors)[0] || ''
  };
};

export const validateChangePasswordInput = ({ currentPassword, newPassword, confirmPassword }) => {
  const errors = {};

  if (!currentPassword || typeof currentPassword !== 'string') {
    errors.currentPassword = 'Current password is required';
  }

  if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 6) {
    errors.newPassword = 'New password must be at least 6 characters long';
  } else if (!/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
    errors.newPassword = 'New password must include at least one letter and one number';
  }

  if (confirmPassword !== undefined && newPassword !== confirmPassword) {
    errors.confirmPassword = 'New password and confirmation do not match';
  }

  if (currentPassword && newPassword && currentPassword === newPassword) {
    errors.newPassword = 'New password must be different from your current password';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    message: Object.values(errors)[0] || ''
  };
};

export const validateProductInput = (payload, isPartial = false) => {
  const errors = {};
  const { name, description, price, category, stock, image } = payload || {};

  if (!isPartial || name !== undefined) {
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.name = 'Product name must be at least 2 characters long';
    }
  }

  if (!isPartial || description !== undefined) {
    if (!description || typeof description !== 'string' || description.trim().length < 10) {
      errors.description = 'Product description must be at least 10 characters long';
    }
  }

  if (!isPartial || price !== undefined) {
    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      errors.price = 'Price must be a valid non-negative number';
    }
  }

  if (!isPartial || category !== undefined) {
    if (!category || typeof category !== 'string' || category.trim().length === 0) {
      errors.category = 'Product category is required';
    }
  }

  if (stock !== undefined) {
    const parsedStock = Number(stock);
    if (!Number.isInteger(parsedStock) || parsedStock < 0) {
      errors.stock = 'Stock must be a non-negative integer';
    }
  }

  if (image !== undefined && image !== '' && typeof image !== 'string') {
    errors.image = 'Product image must be a valid URL or uploaded file path';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    message: Object.values(errors)[0] || ''
  };
};

export const validateOrderInput = ({ customerDetails, deliveryAddress }) => {
  const errors = {};
  const customer = customerDetails || {};
  const address = deliveryAddress || {};

  if (!customer.fullName || typeof customer.fullName !== 'string' || customer.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required';
  }

  if (!isValidEmail(customer.email)) {
    errors.email = 'Valid customer email is required';
  }

  if (!customer.phone || typeof customer.phone !== 'string' || customer.phone.trim().length < 7) {
    errors.phone = 'Valid contact phone number is required';
  }

  if (!address.street || typeof address.street !== 'string' || address.street.trim().length < 4) {
    errors.street = 'Street address is required';
  }

  if (!address.city || typeof address.city !== 'string' || address.city.trim().length < 2) {
    errors.city = 'City is required';
  }

  if (!address.state || typeof address.state !== 'string' || address.state.trim().length < 2) {
    errors.state = 'State / province is required';
  }

  if (!address.postalCode || typeof address.postalCode !== 'string' || address.postalCode.trim().length < 3) {
    errors.postalCode = 'Postal code is required';
  }

  if (!address.country || typeof address.country !== 'string' || address.country.trim().length < 2) {
    errors.country = 'Country is required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    message: Object.values(errors)[0] || ''
  };
};
