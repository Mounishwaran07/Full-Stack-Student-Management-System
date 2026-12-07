import React, { useEffect } from 'react';
import {
  FiX,
  FiMail,
  FiPhone,
  FiMapPin,
  FiBook,
  FiCalendar,
  FiUser,
  FiEdit2,
  FiTrash2,
} from 'react-icons/fi';
import { DEPARTMENT_LABELS } from '../utils/storage.js';

function StudentDetailModal({
  student,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !student) {
    return null;
  }

  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const formatTimestamp = (isoString) => {
    if (!isoString) return '—';
    const parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) return '—';
    return parsed.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-detail-title"
    >
      <div className="modal-card detail-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close student profile"
        >
          <FiX size={18} />
        </button>

        <div className="detail-header">
          <div className="detail-avatar" aria-hidden="true">
            {initials}
          </div>
          <div>
            <span className="reg-badge">{student.registerNumber}</span>
            <h3 id="student-detail-title" className="detail-name">
              {student.name}
            </h3>
            <p className="detail-dept-subtitle">
              {student.department} —{' '}
              {DEPARTMENT_LABELS[student.department] || student.department}
            </p>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">
              <FiBook size={14} aria-hidden="true" />
              <span>Department</span>
            </span>
            <span className="detail-value">{student.department}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <FiCalendar size={14} aria-hidden="true" />
              <span>Academic Year</span>
            </span>
            <span className="detail-value">{student.academicYear}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <FiUser size={14} aria-hidden="true" />
              <span>Gender</span>
            </span>
            <span className="detail-value">{student.gender}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              <FiPhone size={14} aria-hidden="true" />
              <span>Phone Number</span>
            </span>
            <span className="detail-value">{student.phone}</span>
          </div>

          <div className="detail-item detail-item-full">
            <span className="detail-label">
              <FiMail size={14} aria-hidden="true" />
              <span>Email Address</span>
            </span>
            <span className="detail-value">{student.email}</span>
          </div>

          <div className="detail-item detail-item-full">
            <span className="detail-label">
              <FiMapPin size={14} aria-hidden="true" />
              <span>Residential Address</span>
            </span>
            <span className="detail-value">{student.address}</span>
          </div>
        </div>

        <div className="detail-timestamps">
          <span>Registered: {formatTimestamp(student.createdAt)}</span>
          <span>Last Updated: {formatTimestamp(student.updatedAt)}</span>
        </div>

        <div className="detail-actions">
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => onDelete(student)}
          >
            <FiTrash2 size={16} aria-hidden="true" />
            <span>Delete</span>
          </button>

          <div className="detail-actions-right">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onEdit(student)}
            >
              <FiEdit2 size={16} aria-hidden="true" />
              <span>Edit Student</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetailModal;
