import React from 'react';
import { FiMenu, FiUserPlus, FiUsers } from 'react-icons/fi';

const VIEW_META = {
  dashboard: {
    title: 'Academic Dashboard',
    subtitle: 'Overview of student enrollment and department distribution',
  },
  students: {
    title: 'Student Directory',
    subtitle: 'Search, filter, inspect, and manage registered student records',
  },
  register: {
    title: 'Student Registration',
    subtitle: 'Enroll a new student into the academic management system',
  },
  edit: {
    title: 'Update Student Record',
    subtitle: 'Modify existing student information without creating duplicates',
  },
};

function Navbar({
  activeView,
  isEditing,
  totalStudents,
  onOpenMobileMenu,
  onNavigate,
}) {
  const metaKey = activeView === 'register' && isEditing ? 'edit' : activeView;
  const meta = VIEW_META[metaKey] || VIEW_META.dashboard;

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <FiMenu size={22} />
        </button>

        <div className="navbar-heading">
          <h2 className="navbar-title">{meta.title}</h2>
          <p className="navbar-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="navbar-actions">
        <div className="navbar-stat-pill" title="Total Registered Students">
          <FiUsers size={15} aria-hidden="true" />
          <span>{totalStudents} Enrolled</span>
        </div>

        {activeView !== 'register' ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('register')}
          >
            <FiUserPlus size={16} aria-hidden="true" />
            <span>Register Student</span>
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('students')}
          >
            <FiUsers size={16} aria-hidden="true" />
            <span>View Directory</span>
          </button>
        )}
      </div>
    </header>
  );
}

export default Navbar;
