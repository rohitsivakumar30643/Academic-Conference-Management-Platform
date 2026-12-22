// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password validation - at least 8 characters, one uppercase, one lowercase, one number
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;

// Validation rules
export const validationRules = {
  email: {
    required: 'Email is required',
    pattern: {
      value: EMAIL_REGEX,
      message: 'Please enter a valid email address'
    }
  },
  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters long'
    },
    pattern: {
      value: PASSWORD_REGEX,
      message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    }
  },
  name: {
    required: 'Name is required',
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters long'
    },
    maxLength: {
      value: 50,
      message: 'Name cannot exceed 50 characters'
    }
  },
  conferenceName: {
    required: 'Conference name is required',
    minLength: {
      value: 3,
      message: 'Conference name must be at least 3 characters long'
    },
    maxLength: {
      value: 100,
      message: 'Conference name cannot exceed 100 characters'
    }
  },
  description: {
    required: 'Description is required',
    minLength: {
      value: 10,
      message: 'Description must be at least 10 characters long'
    },
    maxLength: {
      value: 500,
      message: 'Description cannot exceed 500 characters'
    }
  },
  location: {
    required: 'Location is required',
    minLength: {
      value: 3,
      message: 'Location must be at least 3 characters long'
    }
  },
  date: {
    required: 'Date is required',
    message: 'Please select a valid date'
  },
  title: {
    required: 'Title is required',
    minLength: {
      value: 5,
      message: 'Title must be at least 5 characters long'
    },
    maxLength: {
      value: 200,
      message: 'Title cannot exceed 200 characters'
    }
  },
  author: {
    required: 'Author is required',
    minLength: {
      value: 2,
      message: 'Author name must be at least 2 characters long'
    }
  }
};

// Real-time validation function
export const validateField = (fieldName, value) => {
  const rules = validationRules[fieldName];
  if (!rules) return { isValid: true, error: '' };

  const errors = [];

  // Required validation
  if (rules.required && (!value || value.trim() === '')) {
    errors.push(rules.required);
  }

  // Skip other validations if field is empty and not required
  if (!value || value.trim() === '') {
    return {
      isValid: false,
      error: errors[0] || ''
    };
  }

  // Min length validation
  if (rules.minLength && value.length < rules.minLength.value) {
    errors.push(rules.minLength.message);
  }

  // Max length validation
  if (rules.maxLength && value.length > rules.maxLength.value) {
    errors.push(rules.maxLength.message);
  }

  // Pattern validation
  if (rules.pattern && !rules.pattern.value.test(value)) {
    errors.push(rules.pattern.message);
  }

  return {
    isValid: errors.length === 0,
    error: errors[0] || ''
  };
};

// Form validation function
export const validateForm = (formData, validationFields) => {
  const errors = {};
  let isValid = true;

  validationFields.forEach(fieldName => {
    const validation = validateField(fieldName, formData[fieldName]);
    if (!validation.isValid) {
      errors[fieldName] = validation.error;
      isValid = false;
    }
  });

  return {
    isValid,
    errors
  };
};

// Real-time validation hook simulation
export const createValidationState = (fields) => {
  const initialState = {};
  fields.forEach(field => {
    initialState[field] = {
      value: '',
      error: '',
      isValid: false,
      isTouched: false
    };
  });
  return initialState;
};

// Error message formatter
export const formatErrorMessage = (error) => {
  if (typeof error === 'string') return error;
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.message) return error.message;
  return 'An unexpected error occurred. Please try again.';
};

// Success message formatter
export const formatSuccessMessage = (action, entity) => {
  const messages = {
    create: `${entity} created successfully!`,
    update: `${entity} updated successfully!`,
    delete: `${entity} deleted successfully!`,
    login: 'Login successful! Redirecting...',
    register: 'Registration successful! Please login.',
    logout: 'Logged out successfully!'
  };
  return messages[action] || 'Operation completed successfully!';
};

// Loading states management
export const createLoadingStates = (actions) => {
  const initialState = {};
  actions.forEach(action => {
    initialState[action] = false;
  });
  return initialState;
};

// Form field change handler with validation
export const handleFieldChange = (fieldName, value, setFormData, setValidationErrors) => {
  setFormData(prev => ({
    ...prev,
    [fieldName]: value
  }));

  const validation = validateField(fieldName, value);
  setValidationErrors(prev => ({
    ...prev,
    [fieldName]: validation.error
  }));
};

// Debounced validation for better UX
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Debounced validation
export const debouncedValidation = debounce(validateField, 300);
