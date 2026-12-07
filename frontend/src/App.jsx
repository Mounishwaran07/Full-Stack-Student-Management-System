
import React, { useState, useEffect, useMemo } from 'react';
import { FiCheckCircle, FiAlertCircle, FiX } from 'react-icons/fi';

import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './components/Dashboard.jsx';
import StudentForm from './components/StudentForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import StudentTable from './components/StudentTable.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import StudentDetailModal from './components/StudentDetailModal.jsx';

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from './services/studentService.js';

import { normalizeRegisterNumber } from './utils/validation.js';

function App() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [activeView, setActiveView] = useState('dashboard');
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('ALL');
  const [selectedYear, setSelectedYear] = useState('ALL');

  const [notification, setNotification] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fetch students from MySQL when the application opens
  useEffect(() => {
    let isMounted = true;

    const fetchStudents = async () => {
      try {
        const data = await getStudents();

        if (isMounted) {
          setStudents(data);
        }
      } catch (error) {
        if (isMounted) {
          setNotification({
            type: 'error',
            message: error.message || 'Unable to load student records.',
          });
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchStudents();

    return () => {
      isMounted = false;
    };
  }, []);

  // Auto-dismiss notifications after 5 seconds
  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotification(null);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [notification]);

  // Search and filter students
  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        query === '' ||
        student.name.toLowerCase().includes(query) ||
        student.registerNumber.toLowerCase().includes(query);

      const matchesDepartment =
        selectedDepartment === 'ALL' ||
        student.department === selectedDepartment;

      const matchesYear =
        selectedYear === 'ALL' ||
        student.academicYear === selectedYear;

      return matchesSearch && matchesDepartment && matchesYear;
    });
  }, [students, searchQuery, selectedDepartment, selectedYear]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedDepartment !== 'ALL' ||
    selectedYear !== 'ALL';

  const handleNavigate = (view) => {
    if (view !== 'register') {
      setEditingStudent(null);
    } else if (activeView !== 'register') {
      setEditingStudent(null);
    }

    setActiveView(view);
  };

  const handleNavigateToStudentsWithFilter = (filters = {}) => {
    setEditingStudent(null);
    setSearchQuery('');
    setSelectedDepartment(filters.department || 'ALL');
    setSelectedYear(filters.year || 'ALL');
    setActiveView('students');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDepartment('ALL');
    setSelectedYear('ALL');
  };

  // Add or update student using the backend API
  const handleSaveStudent = async (formData) => {
    const cleanedPayload = {
      name: formData.name.trim(),
      registerNumber: normalizeRegisterNumber(formData.registerNumber),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      department: formData.department,
      academicYear: formData.academicYear,
      gender: formData.gender,
      address: formData.address.trim(),
    };

    try {
      if (editingStudent) {
        const updatedStudent = await updateStudent(
          editingStudent.id,
          cleanedPayload
        );

        setStudents((prev) =>
          prev.map((student) =>
            student.id === editingStudent.id ? updatedStudent : student
          )
        );

        setNotification({
          type: 'success',
          message: `Updated record for ${updatedStudent.name} successfully.`,
        });

        setEditingStudent(null);
        setActiveView('students');

        return true;
      }

      const newStudent = await addStudent(cleanedPayload);

      setStudents((prev) => [newStudent, ...prev]);

      setNotification({
        type: 'success',
        message: `Registered ${newStudent.name} successfully.`,
        actionLabel: 'View Directory',
        onAction: () => {
          setNotification(null);
          setActiveView('students');
        },
      });

      return true;
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.message || 'Unable to save student.',
      });

      return false;
    }
  };

  const handleStartEdit = (student) => {
    setViewingStudent(null);
    setEditingStudent(student);
    setActiveView('register');
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
    setActiveView('students');
  };

  const handleRequestDelete = (student) => {
    setViewingStudent(null);
    setDeletingStudent(student);
  };

  // Delete student from MySQL
  const handleConfirmDelete = async () => {
    if (!deletingStudent) return;

    const target = deletingStudent;

    try {
      await deleteStudent(target.id);

      setStudents((prev) =>
        prev.filter((student) => student.id !== target.id)
      );

      setDeletingStudent(null);

      if (editingStudent && editingStudent.id === target.id) {
        setEditingStudent(null);
        setActiveView('students');
      }

      setNotification({
        type: 'success',
        message: `Deleted record for ${target.name} successfully.`,
      });
    } catch (error) {
      setDeletingStudent(null);

      setNotification({
        type: 'error',
        message: error.message || 'Unable to delete student.',
      });
    }
  };

  // Sample data is not loaded into the database automatically
  const handleLoadSampleData = () => {
    setNotification({
      type: 'error',
      message: 'Sample data is disabled. Please register a student.',
    });
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        totalStudents={students.length}
        isEditing={Boolean(editingStudent)}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="app-main">
        <Navbar
          activeView={activeView}
          isEditing={Boolean(editingStudent)}
          totalStudents={students.length}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onNavigate={handleNavigate}
        />

        <main className="app-content">
          {notification && (
            <div
              className={`toast-banner ${notification.type === 'error'
                  ? 'toast-banner-error'
                  : 'toast-banner-success'
                }`}
              role="status"
              aria-live="polite"
            >
              <div className="toast-banner-body">
                {notification.type === 'error' ? (
                  <FiAlertCircle size={18} aria-hidden="true" />
                ) : (
                  <FiCheckCircle size={18} aria-hidden="true" />
                )}

                <span>{notification.message}</span>
              </div>

              <div className="toast-banner-actions">
                {notification.actionLabel && notification.onAction && (
                  <button
                    type="button"
                    className="toast-action-btn"
                    onClick={notification.onAction}
                  >
                    {notification.actionLabel}
                  </button>
                )}

                <button
                  type="button"
                  className="toast-close-btn"
                  onClick={() => setNotification(null)}
                  aria-label="Dismiss notification"
                >
                  <FiX size={16} />
                </button>
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="empty-state-card">
              <p className="empty-state-text">
                Loading student records from database...
              </p>
            </div>
          ) : (
            <>
              {activeView === 'dashboard' && (
                <Dashboard
                  students={students}
                  onNavigateToStudents={handleNavigateToStudentsWithFilter}
                  onNavigateToRegister={() => handleNavigate('register')}
                  onViewStudent={(student) => setViewingStudent(student)}
                />
              )}

              {activeView === 'students' && (
                <div className="students-view">
                  <SearchBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedDepartment={selectedDepartment}
                    onDepartmentChange={setSelectedDepartment}
                    selectedYear={selectedYear}
                    onYearChange={setSelectedYear}
                    onResetFilters={handleResetFilters}
                    totalCount={students.length}
                    filteredCount={filteredStudents.length}
                  />

                  <StudentTable
                    students={filteredStudents}
                    totalStudentsCount={students.length}
                    hasActiveFilters={hasActiveFilters}
                    onView={(student) => setViewingStudent(student)}
                    onEdit={handleStartEdit}
                    onDelete={handleRequestDelete}
                    onResetFilters={handleResetFilters}
                    onRegisterNew={() => handleNavigate('register')}
                    onLoadSampleData={handleLoadSampleData}
                  />
                </div>
              )}

              {activeView === 'register' && (
                <StudentForm
                  existingStudents={students}
                  editingStudent={editingStudent}
                  onSaveStudent={handleSaveStudent}
                  onCancelEdit={handleCancelEdit}
                />
              )}
            </>
          )}
        </main>
      </div>

      <StudentDetailModal
        student={viewingStudent}
        isOpen={Boolean(viewingStudent)}
        onClose={() => setViewingStudent(null)}
        onEdit={handleStartEdit}
        onDelete={handleRequestDelete}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingStudent)}
        student={deletingStudent}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingStudent(null)}
      />
    </div>
  );
}

export default App;
