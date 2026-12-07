import React from 'react';
import {
  FiEye,
  FiEdit2,
  FiTrash2,
  FiUsers,
  FiSearch,
  FiUserPlus,
  FiRotateCcw,
  FiRefreshCw,
} from 'react-icons/fi';

function StudentTable({
  students,
  totalStudentsCount,
  hasActiveFilters,
  onView,
  onEdit,
  onDelete,
  onResetFilters,
  onRegisterNew,
  onLoadSampleData,
}) {
  if (totalStudentsCount === 0) {
    return (
      <div className="empty-state-card">
        <div className="empty-state-icon" aria-hidden="true">
          <FiUsers size={34} />
        </div>
        <h3 className="empty-state-title">No Students Registered Yet</h3>
        <p className="empty-state-text">
          Your student directory is currently empty. Add a new student record or
          load sample college records to explore the dashboard.
        </p>
        <div className="empty-state-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onRegisterNew}
          >
            <FiUserPlus size={16} aria-hidden="true" />
            <span>Register Student</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onLoadSampleData}
          >
            <FiRefreshCw size={16} aria-hidden="true" />
            <span>Load Sample Data</span>
          </button>
        </div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state-card">
        <div className="empty-state-icon" aria-hidden="true">
          <FiSearch size={34} />
        </div>
        <h3 className="empty-state-title">No Matching Students Found</h3>
        <p className="empty-state-text">
          We could not find any students matching your current search term or
          selected filters. Try adjusting or clearing your filters.
        </p>
        {hasActiveFilters && (
          <div className="empty-state-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onResetFilters}
            >
              <FiRotateCcw size={16} aria-hidden="true" />
              <span>Clear Search &amp; Filters</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="table-card">
      <div className="table-responsive">
        <table className="student-table">
          <thead>
            <tr>
              <th scope="col">Register No.</th>
              <th scope="col">Student</th>
              <th scope="col">Department</th>
              <th scope="col">Academic Year</th>
              <th scope="col">Phone</th>
              <th scope="col">Gender</th>
              <th scope="col" className="text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td data-label="Register No.">
                  <span className="reg-badge">{student.registerNumber}</span>
                </td>

                <td data-label="Student">
                  <div className="table-student-cell">
                    <div className="student-avatar" aria-hidden="true">
                      {student.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div>
                      <p className="table-student-name">{student.name}</p>
                      <p className="table-student-email">{student.email}</p>
                    </div>
                  </div>
                </td>

                <td data-label="Department">
                  <span
                    className={`dept-badge dept-badge-${student.department.toLowerCase()}`}
                  >
                    {student.department}
                  </span>
                </td>

                <td data-label="Academic Year">
                  <span className="year-pill">{student.academicYear}</span>
                </td>

                <td data-label="Phone">
                  <span className="table-phone">{student.phone}</span>
                </td>

                <td data-label="Gender">{student.gender}</td>

                <td data-label="Actions" className="actions-cell">
                  <div className="action-btn-group">
                    <button
                      type="button"
                      className="icon-btn icon-btn-view"
                      onClick={() => onView(student)}
                      aria-label={`View ${student.name}`}
                      title="View Student"
                    >
                      <FiEye size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn-edit"
                      onClick={() => onEdit(student)}
                      aria-label={`Edit ${student.name}`}
                      title="Edit Student"
                    >
                      <FiEdit2 size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn-delete"
                      onClick={() => onDelete(student)}
                      aria-label={`Delete ${student.name}`}
                      title="Delete Student"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
