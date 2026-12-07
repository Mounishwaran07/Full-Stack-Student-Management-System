import React from 'react';
import {
  FiBookOpen,
  FiHome,
  FiUsers,
  FiUserPlus,
  FiX,
  FiDatabase,
} from 'react-icons/fi';

function Sidebar({
  activeView,
  onNavigate,
  totalStudents,
  isEditing,
  isMobileOpen,
  onCloseMobile,
}) {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: FiHome,
    },
    {
      id: 'students',
      label: 'Student Directory',
      icon: FiUsers,
      badge: totalStudents,
    },
    {
      id: 'register',
      label: isEditing ? 'Edit Student' : 'Register Student',
      icon: FiUserPlus,
    },
  ];

  const handleNavClick = (viewId) => {
    onNavigate(viewId);
    onCloseMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isMobileOpen ? 'sidebar-open' : ''}`}
        aria-label="Primary Navigation"
      >
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="brand-icon" aria-hidden="true">
              <FiBookOpen size={22} />
            </div>
            <div>
              <h1 className="brand-title">EduTrack</h1>
              <p className="brand-subtitle">College Admin Portal</p>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="sidebar-section-label">Management</p>
          <ul className="nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="nav-item-content">
                      <Icon size={18} aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && (
                      <span className="nav-badge">{item.badge}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="storage-status-card">
            <div className="storage-status-header">
              <FiDatabase size={16} aria-hidden="true" />
              <span>LocalStorage Sync</span>
            </div>
            <p className="storage-status-text">
              {totalStudents} {totalStudents === 1 ? 'record' : 'records'} saved
              locally in your browser.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
