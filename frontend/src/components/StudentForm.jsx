import React, { useState, useEffect } from 'react';
import {
  FiUser,
  FiHash,
  FiMail,
  FiPhone,
  FiBook,
  FiCalendar,
  FiMapPin,
  FiSave,
  FiUserPlus,
  FiRotateCcw,
  FiArrowLeft,
  FiAlertCircle,
} from 'react-icons/fi';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  DEPARTMENT_LABELS,
  GENDERS,
} from '../utils/storage.js';
import {
  validateStudentField,
  validateStudentForm,
} from '../utils/validation.js';

const EMPTY_FORM = {
  name: '',
  registerNumber: '',
  email: '',
  phone: '',
  department: '',
  academicYear: '',
  gender: '',
  address: '',
};

function StudentForm({
  existingStudents,
  editingStudent,
  onSaveStudent,
  onCancelEdit,
}) {
  const isEditing = Boolean(editingStudent);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name || '',
        registerNumber: editingStudent.registerNumber || '',
        email: editingStudent.email || '',
        phone: editingStudent.phone || '',
        department: editingStudent.department || '',
        academicYear: editingStudent.academicYear || '',
        gender: editingStudent.gender || '',
        address: editingStudent.address || '',
      });
    } else {
      setFormData(EMPTY_FORM);
    }
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
  }, [editingStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name] || submitAttempted) {
      const fieldError = validateStudentField(
        name,
        value,
        existingStudents,
        editingStudent?.id || null
      );
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) {
          next[name] = fieldError;
        } else {
          delete next[name];
        }
        return next;
      });
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldError = validateStudentField(
      name,
      value,
      existingStudents,
      editingStudent?.id || null
    );
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) {
        next[name] = fieldError;
      } else {
        delete next[name];
      }
      return next;
    });
  };

  const handleReset = () => {
    if (isEditing) {
      onCancelEdit();
      return;
    }
    setFormData(EMPTY_FORM);
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id || null
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({
        name: true,
        registerNumber: true,
        email: true,
        phone: true,
        department: true,
        academicYear: true,
        gender: true,
        address: true,
      });
      return;
    }

    const saved = await onSaveStudent(formData);

    if (saved && !isEditing) {
      setFormData(EMPTY_FORM);
      setErrors({});
      setTouched({});
      setSubmitAttempted(false);
    }
  };
  const errorCount = Object.keys(errors).length;

  return (
    <section className="form-container" aria-label={isEditing ? 'Edit Student Form' : 'Student Registration Form'}>
      <div className="form-card">
        <div className="form-card-header">
          <div>
            <h3 className="form-title">
              {isEditing ? 'Edit Student Information' : 'New Student Registration'}
            </h3>
            <p className="form-subtitle">
              {isEditing
                ? `Updating record for ${editingStudent.name} (${editingStudent.registerNumber}).`
                : 'Fill in all required academic and contact details to register a student.'}
            </p>
          </div>

          {isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              <FiArrowLeft size={16} aria-hidden="true" />
              <span>Back to Directory</span>
            </button>
          )}
        </div>

        {submitAttempted && errorCount > 0 && (
          <div className="form-error-summary" role="alert">
            <FiAlertCircle size={18} aria-hidden="true" />
            <span>
              Please fix {errorCount} validation{' '}
              {errorCount === 1 ? 'error' : 'errors'} below before submitting.
            </span>
          </div>
        )}

        <form className="student-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            {/* Student Name */}
            <div className="form-field">
              <label htmlFor="name" className="field-label">
                <FiUser size={15} aria-hidden="true" />
                <span>
                  Student Name <span className="required-mark">*</span>
                </span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`field-input ${errors.name ? 'field-input-error' : ''}`}
                placeholder="e.g., Aarav Sharma"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="field-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Register Number */}
            <div className="form-field">
              <label htmlFor="registerNumber" className="field-label">
                <FiHash size={15} aria-hidden="true" />
                <span>
                  Register Number <span className="required-mark">*</span>
                </span>
              </label>
              <input
                id="registerNumber"
                name="registerNumber"
                type="text"
                className={`field-input mono-input ${errors.registerNumber ? 'field-input-error' : ''
                  }`}
                placeholder="e.g., 2026CSE001"
                value={formData.registerNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.registerNumber)}
                aria-describedby={
                  errors.registerNumber ? 'registerNumber-error' : undefined
                }
              />
              {errors.registerNumber && (
                <p id="registerNumber-error" className="field-error" role="alert">
                  {errors.registerNumber}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="form-field">
              <label htmlFor="email" className="field-label">
                <FiMail size={15} aria-hidden="true" />
                <span>
                  Email Address <span className="required-mark">*</span>
                </span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`field-input ${errors.email ? 'field-input-error' : ''}`}
                placeholder="e.g., student@college.edu"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p id="email-error" className="field-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div className="form-field">
              <label htmlFor="phone" className="field-label">
                <FiPhone size={15} aria-hidden="true" />
                <span>
                  Phone Number <span className="required-mark">*</span>
                </span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className={`field-input ${errors.phone ? 'field-input-error' : ''}`}
                placeholder="e.g., 9876543210"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
              />
              {errors.phone && (
                <p id="phone-error" className="field-error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Department */}
            <div className="form-field">
              <label htmlFor="department" className="field-label">
                <FiBook size={15} aria-hidden="true" />
                <span>
                  Department <span className="required-mark">*</span>
                </span>
              </label>
              <select
                id="department"
                name="department"
                className={`field-input ${errors.department ? 'field-input-error' : ''
                  }`}
                value={formData.department}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.department)}
                aria-describedby={
                  errors.department ? 'department-error' : undefined
                }
              >
                <option value="">Select Department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept} — {DEPARTMENT_LABELS[dept]}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p id="department-error" className="field-error" role="alert">
                  {errors.department}
                </p>
              )}
            </div>

            {/* Academic Year */}
            <div className="form-field">
              <label htmlFor="academicYear" className="field-label">
                <FiCalendar size={15} aria-hidden="true" />
                <span>
                  Academic Year <span className="required-mark">*</span>
                </span>
              </label>
              <select
                id="academicYear"
                name="academicYear"
                className={`field-input ${errors.academicYear ? 'field-input-error' : ''
                  }`}
                value={formData.academicYear}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.academicYear)}
                aria-describedby={
                  errors.academicYear ? 'academicYear-error' : undefined
                }
              >
                <option value="">Select Academic Year</option>
                {ACADEMIC_YEARS.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              {errors.academicYear && (
                <p id="academicYear-error" className="field-error" role="alert">
                  {errors.academicYear}
                </p>
              )}
            </div>

            {/* Gender */}
            <div className="form-field form-field-full">
              <span className="field-label" id="gender-group-label">
                <FiUser size={15} aria-hidden="true" />
                <span>
                  Gender <span className="required-mark">*</span>
                </span>
              </span>
              <div
                className="radio-group"
                role="radiogroup"
                aria-labelledby="gender-group-label"
              >
                {GENDERS.map((option) => (
                  <label
                    key={option}
                    className={`radio-pill ${formData.gender === option ? 'radio-pill-selected' : ''
                      } ${errors.gender ? 'radio-pill-error' : ''}`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      checked={formData.gender === option}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              {errors.gender && (
                <p id="gender-error" className="field-error" role="alert">
                  {errors.gender}
                </p>
              )}
            </div>

            {/* Address */}
            <div className="form-field form-field-full">
              <div className="field-label-row">
                <label htmlFor="address" className="field-label">
                  <FiMapPin size={15} aria-hidden="true" />
                  <span>
                    Residential Address <span className="required-mark">*</span>
                  </span>
                </label>
                <span className="char-counter">
                  {formData.address.length} / 250
                </span>
              </div>
              <textarea
                id="address"
                name="address"
                rows={3}
                maxLength={250}
                className={`field-input field-textarea ${errors.address ? 'field-input-error' : ''
                  }`}
                placeholder="Enter full street address, city, state, and PIN code"
                value={formData.address}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'address-error' : undefined}
              />
              {errors.address && (
                <p id="address-error" className="field-error" role="alert">
                  {errors.address}
                </p>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              <FiRotateCcw size={16} aria-hidden="true" />
              <span>{isEditing ? 'Cancel Update' : 'Reset Form'}</span>
            </button>

            <button type="submit" className="btn btn-primary">
              {isEditing ? (
                <>
                  <FiSave size={16} aria-hidden="true" />
                  <span>Update Student</span>
                </>
              ) : (
                <>
                  <FiUserPlus size={16} aria-hidden="true" />
                  <span>Register Student</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default StudentForm;
