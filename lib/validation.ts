/**
 * Validation utilities for API endpoints
 */

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhoneNumber(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s\-()]+$/;
  return phoneRegex.test(phone);
}

export function validateProductData(data: unknown): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  const obj = (data as Record<string, unknown>) || {};

  if (!obj.name || typeof obj.name !== 'string' || (obj.name as string).trim() === '') {
    errors.push('Product name is required');
  }

  if (!obj.description || typeof obj.description !== 'string') {
    errors.push('Product description is required');
  }

  if (typeof obj.price !== 'number' || (obj.price as number) < 0) {
    errors.push('Product price must be a positive number');
  }

  if (!obj.category || typeof obj.category !== 'string') {
    errors.push('Product category is required');
  }

  if (typeof obj.inStock !== 'boolean') {
    errors.push('Stock status is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateOrderData(data: unknown): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const obj = (data as Record<string, unknown>) || {};

  if (!Array.isArray(obj.items) || obj.items.length === 0) {
    errors.push('Order must contain at least one item');
  }

  if (typeof obj.total !== 'number' || (obj.total as number) < 0) {
    errors.push('Order total must be a valid number');
  }

  const addressErrors = validateAddressData(obj.shippingAddress);
  if (!addressErrors.valid) {
    errors.push(...addressErrors.errors);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateAddressData(data: unknown): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const obj = (data as Record<string, unknown>) || {};

  const requiredFields = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'street',
    'city',
    'state',
    'zipCode',
    'country',
  ];

  requiredFields.forEach((field) => {
    if (!obj[field] || typeof obj[field] !== 'string') {
      errors.push(`${field} is required`);
    }
  });

  if (obj.email && typeof obj.email === 'string' && !validateEmail(obj.email)) {
    errors.push('Invalid email format');
  }

  if (obj.phone && typeof obj.phone === 'string' && !validatePhoneNumber(obj.phone)) {
    errors.push('Invalid phone number format');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
