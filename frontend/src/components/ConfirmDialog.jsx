import React, { useEffect } from 'react';
import { FiAlertTriangle, FiTrash2, FiX } from 'react-icons/fi';

function ConfirmDialog({
  isOpen,
  student,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen || !student) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      <div className="modal-card confirm-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onCancel}
          aria-label="Close confirmation dialog"
        >
          <FiX size={18} />
        </button>

        <div className="confirm-icon-wrapper" aria-hidden="true">
          <FiAlertTriangle size={28} />
        </div>

        <h3 id="confirm-dialog-title" className="confirm-title">
          Delete Student Record?
        </h3>

        <p id="confirm-dialog-desc" className="confirm-description">
          Are you sure you want to permanently remove{' '}
          <strong>{student.name}</strong> ({student.registerNumber}) from the
          system? This action cannot be undone.
        </p>

        <div className="confirm-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
          >
            <FiTrash2 size={16} aria-hidden="true" />
            <span>Delete Student</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
