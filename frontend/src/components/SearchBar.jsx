import React from 'react';
import { FiSearch, FiFilter, FiX, FiRotateCcw } from 'react-icons/fi';
import { ACADEMIC_YEARS, DEPARTMENTS } from '../utils/storage.js';

function SearchBar({
  searchQuery,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  selectedYear,
  onYearChange,
  onResetFilters,
  totalCount,
  filteredCount,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedDepartment !== 'ALL' ||
    selectedYear !== 'ALL';

  return (
    <section className="search-filter-card" aria-label="Search and filter students">
      <div className="search-filter-grid">
        <div className="search-input-group">
          <label htmlFor="student-search" className="sr-only">
            Search by student name or register number
          </label>
          <FiSearch className="search-icon" size={18} aria-hidden="true" />
          <input
            id="student-search"
            type="text"
            className="search-input"
            placeholder="Search by student name or register number..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
            >
              <FiX size={16} />
            </button>
          )}
        </div>

        <div className="filter-select-group">
          <label htmlFor="department-filter" className="filter-label">
            <FiFilter size={14} aria-hidden="true" />
            <span>Department</span>
          </label>
          <select
            id="department-filter"
            className="filter-select"
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            <option value="ALL">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-select-group">
          <label htmlFor="year-filter" className="filter-label">
            <FiFilter size={14} aria-hidden="true" />
            <span>Academic Year</span>
          </label>
          <select
            id="year-filter"
            className="filter-select"
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
          >
            <option value="ALL">All Years</option>
            {ACADEMIC_YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="search-filter-meta">
        <p className="results-summary">
          Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{' '}
          {totalCount === 1 ? 'student' : 'students'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn-link-reset"
            onClick={onResetFilters}
          >
            <FiRotateCcw size={14} aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </section>
  );
}

export default SearchBar;
