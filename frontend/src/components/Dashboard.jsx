import React from 'react';
import {
  FiUsers,
  FiLayers,
  FiAward,
  FiCalendar,
  FiUserPlus,
  FiArrowRight,
  FiEye,
  FiBarChart2,
} from 'react-icons/fi';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  DEPARTMENT_LABELS,
} from '../utils/storage.js';

function Dashboard({
  students,
  onNavigateToStudents,
  onNavigateToRegister,
  onViewStudent,
}) {
  const totalStudents = students.length;

  const departmentCounts = DEPARTMENTS.map((dept) => {
    const count = students.filter((s) => s.department === dept).length;
    const percentage =
      totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
    return {
      code: dept,
      name: DEPARTMENT_LABELS[dept],
      count,
      percentage,
    };
  });

  const activeDepartmentsCount = departmentCounts.filter(
    (d) => d.count > 0
  ).length;

  const topDepartment = departmentCounts.reduce(
    (best, current) => (current.count > best.count ? current : best),
    { code: '—', name: 'No enrollments yet', count: 0 }
  );

  const yearCounts = ACADEMIC_YEARS.map((year) => {
    const count = students.filter((s) => s.academicYear === year).length;
    const percentage =
      totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
    return {
      year,
      count,
      percentage,
    };
  });

  const activeYearsCount = yearCounts.filter((y) => y.count > 0).length;

  const recentStudents = [...students]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="dashboard">
      {/* Summary Statistics */}
      <section className="kpi-grid" aria-label="Enrollment Statistics">
        <article className="kpi-card kpi-card-primary">
          <div className="kpi-content">
            <p className="kpi-label">Total Registered Students</p>
            <h3 className="kpi-value">{totalStudents}</h3>
            <p className="kpi-caption">Active records in LocalStorage</p>
          </div>
          <div className="kpi-icon-box" aria-hidden="true">
            <FiUsers size={24} />
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-content">
            <p className="kpi-label">Active Departments</p>
            <h3 className="kpi-value">
              {activeDepartmentsCount}
              <span className="kpi-value-sub"> / {DEPARTMENTS.length}</span>
            </h3>
            <p className="kpi-caption">Departments with enrolled students</p>
          </div>
          <div className="kpi-icon-box kpi-icon-navy" aria-hidden="true">
            <FiLayers size={24} />
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-content">
            <p className="kpi-label">Largest Department</p>
            <h3 className="kpi-value">
              {topDepartment.count > 0 ? topDepartment.code : '—'}
            </h3>
            <p className="kpi-caption">
              {topDepartment.count > 0
                ? `${topDepartment.count} ${
                    topDepartment.count === 1 ? 'student' : 'students'
                  } enrolled`
                : 'No records available'}
            </p>
          </div>
          <div className="kpi-icon-box kpi-icon-navy" aria-hidden="true">
            <FiAward size={24} />
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-content">
            <p className="kpi-label">Academic Cohorts</p>
            <h3 className="kpi-value">
              {activeYearsCount}
              <span className="kpi-value-sub"> / {ACADEMIC_YEARS.length}</span>
            </h3>
            <p className="kpi-caption">Year groups currently active</p>
          </div>
          <div className="kpi-icon-box kpi-icon-navy" aria-hidden="true">
            <FiCalendar size={24} />
          </div>
        </article>
      </section>

      {/* Department-wise Count */}
      <section className="dashboard-panel" aria-label="Department-wise Student Count">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">
              <FiBarChart2 size={18} aria-hidden="true" />
              <span>Department-wise Student Count</span>
            </h3>
            <p className="panel-subtitle">
              Click any department card to view its enrolled students
            </p>
          </div>
          <button
            type="button"
            className="btn-link-action"
            onClick={() => onNavigateToStudents()}
          >
            <span>View Full Directory</span>
            <FiArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="dept-grid">
          {departmentCounts.map((dept) => (
            <button
              key={dept.code}
              type="button"
              className="dept-card"
              onClick={() => onNavigateToStudents({ department: dept.code })}
              title={`Filter directory by ${dept.code}`}
            >
              <div className="dept-card-top">
                <span className={`dept-badge dept-badge-${dept.code.toLowerCase()}`}>
                  {dept.code}
                </span>
                <span className="dept-count">{dept.count}</span>
              </div>
              <p className="dept-full-name">{dept.name}</p>
              <div className="dept-progress-track" aria-hidden="true">
                <div
                  className="dept-progress-fill"
                  style={{ width: `${dept.percentage}%` }}
                />
              </div>
              <p className="dept-share">{dept.percentage}% of total</p>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom 2-column grid */}
      <div className="dashboard-split-grid">
        {/* Academic Year Breakdown */}
        <section className="dashboard-panel" aria-label="Academic Year Distribution">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Academic Year Distribution</h3>
              <p className="panel-subtitle">Enrollment across study years</p>
            </div>
          </div>

          <div className="year-list">
            {yearCounts.map((item) => (
              <button
                key={item.year}
                type="button"
                className="year-row"
                onClick={() => onNavigateToStudents({ year: item.year })}
                title={`Filter directory by ${item.year}`}
              >
                <div className="year-row-header">
                  <span className="year-label">{item.year}</span>
                  <span className="year-count">
                    {item.count} {item.count === 1 ? 'student' : 'students'} (
                    {item.percentage}%)
                  </span>
                </div>
                <div className="year-bar-track" aria-hidden="true">
                  <div
                    className="year-bar-fill"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Recently Registered Students */}
        <section className="dashboard-panel" aria-label="Recently Registered Students">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Recently Registered Students</h3>
              <p className="panel-subtitle">Latest entries in the directory</p>
            </div>
            <button
              type="button"
              className="btn-link-action"
              onClick={onNavigateToRegister}
            >
              <FiUserPlus size={15} aria-hidden="true" />
              <span>Add New</span>
            </button>
          </div>

          {recentStudents.length === 0 ? (
            <div className="dashboard-empty">
              <p>No students registered yet.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onNavigateToRegister}
              >
                <FiUserPlus size={16} aria-hidden="true" />
                <span>Register First Student</span>
              </button>
            </div>
          ) : (
            <ul className="recent-list">
              {recentStudents.map((student) => (
                <li key={student.id} className="recent-item">
                  <div className="recent-student-info">
                    <div className="student-avatar" aria-hidden="true">
                      {student.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div>
                      <p className="recent-name">{student.name}</p>
                      <p className="recent-meta">
                        <span className="mono-text">{student.registerNumber}</span>
                        {' • '}
                        <span>{student.department}</span>
                        {' • '}
                        <span>{student.academicYear}</span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn icon-btn-view"
                    onClick={() => onViewStudent(student)}
                    aria-label={`View details for ${student.name}`}
                    title="View details"
                  >
                    <FiEye size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
