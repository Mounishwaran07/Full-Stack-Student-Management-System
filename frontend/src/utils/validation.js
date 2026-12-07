import { ACADEMIC_YEARS, DEPARTMENTS, GENDERS } from './storage.js';

const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]*$/;
const REG_NO_REGEX = /^[A-Za-z0-9-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeRegisterNumber(value) {
  return String(value || '').trim().toUpperCase();
}

export function validateStudentField(
  fieldName,
  value,
  existingStudents = [],
  editingStudentId = null
) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  switch (fieldName) {
    case 'name': {
      if (!trimmed) {
        return 'Student name is required.';
      }
      if (trimmed.length < 2) {
        return 'Student name must be at least 2 characters.';
      }
      if (trimmed.length > 80) {
        return 'Student name must not exceed 80 characters.';
      }
      if (!NAME_REGEX.test(trimmed)) {
        return 'Student name can only contain letters, spaces, dots, hyphens, or apostrophes.';
      }
      return '';
    }

    case 'registerNumber': {
      if (!trimmed) {
        return 'Register number is required.';
      }
      if (trimmed.length < 4 || trimmed.length > 20) {
        return 'Register number must be between 4 and 20 characters.';
      }
      if (!REG_NO_REGEX.test(trimmed)) {
        return 'Register number can only contain letters, numbers, and hyphens.';
      }
      const normalized = normalizeRegisterNumber(trimmed);
      const duplicate = existingStudents.some(
        (student) =>
          student.id !== editingStudentId &&
          normalizeRegisterNumber(student.registerNumber) === normalized
      );
      if (duplicate) {
        return `Register number "${normalized}" is already assigned to another student.`;
      }
      return '';
    }

    case 'email': {
      if (!trimmed) {
        return 'Email address is required.';
      }
      if (!EMAIL_REGEX.test(trimmed)) {
        return 'Please enter a valid email address (e.g., name@college.edu).';
      }
      return '';
    }

    case 'phone': {
      if (!trimmed) {
        return 'Phone number is required.';
      }
      if (/[a-zA-Z]/.test(trimmed)) {
        return 'Phone number cannot contain letters.';
      }
      const digitsOnly = trimmed.replace(/[\s\-().+]/g, '');
      if (!/^\d{10,13}$/.test(digitsOnly)) {
        return 'Please enter a valid 10-digit phone number (or 10-13 digits with country code).';
      }
      return '';
    }

    case 'department': {
      if (!trimmed) {
        return 'Please select a department.';
      }
      if (!DEPARTMENTS.includes(trimmed)) {
        return 'Selected department is invalid.';
      }
      return '';
    }

    case 'academicYear': {
      if (!trimmed) {
        return 'Please select an academic year.';
      }
      if (!ACADEMIC_YEARS.includes(trimmed)) {
        return 'Selected academic year is invalid.';
      }
      return '';
    }

    case 'gender': {
      if (!trimmed) {
        return 'Please select a gender.';
      }
      if (!GENDERS.includes(trimmed)) {
        return 'Selected gender is invalid.';
      }
      return '';
    }

    case 'address': {
      if (!trimmed) {
        return 'Address is required.';
      }
      if (trimmed.length < 5) {
        return 'Address must be at least 5 characters.';
      }
      if (trimmed.length > 250) {
        return 'Address must not exceed 250 characters.';
      }
      return '';
    }

    default:
      return '';
  }
}

export function validateStudentForm(
  formData,
  existingStudents = [],
  editingStudentId = null
) {
  const fields = [
    'name',
    'registerNumber',
    'email',
    'phone',
    'department',
    'academicYear',
    'gender',
    'address',
  ];

  const errors = {};
  for (const field of fields) {
    const error = validateStudentField(
      field,
      formData[field],
      existingStudents,
      editingStudentId
    );
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
