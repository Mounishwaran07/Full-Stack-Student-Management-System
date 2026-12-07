# EduTrack — Student Registration & Management System

A responsive, modern Student Registration and Management web application built with **React.js**, **JavaScript**, **HTML5**, **CSS3**, **React Hooks**, and **browser LocalStorage** for client-side persistence.

## Features

- **Academic Dashboard**
  - Displays total registered students, active departments, largest department, and active academic cohorts.
  - Shows department-wise student counts (`ECE`, `CSE`, `EEE`, `IT`, `MECH`, `CIVIL`) and academic year breakdowns with interactive drill-down filtering.
  - Lists recently registered students with quick profile access.
- **Student Registration & Editing**
  - Controlled form with fields for Student Name, Register Number, Email Address, Phone Number, Department, Academic Year, Gender, and Residential Address.
  - Inline and submit-time validation for required fields, email format, phone number digits, and case-insensitive duplicate register number prevention.
  - Supports editing existing records in place without creating duplicates.
- **Student Directory Management**
  - Responsive table layout on desktop/tablet and stacked card layout on mobile devices.
  - View detailed student profile modal, edit existing records, and delete records with a confirmation dialog.
  - Empty states for both zero registered records and zero search/filter matches.
- **Search & Multi-Criteria Filtering**
  - Instant search by student name or register number.
  - Filter by Department and Academic Year with one-click filter reset.
- **Browser LocalStorage Persistence**
  - Automatically loads existing student records on startup and seeds realistic sample data on first launch.
  - Persists all additions, edits, and deletions across browser refreshes under `edutrack_students_v1`.

## Tech Stack

- **Frontend:** React 18 (Functional Components, `useState`, `useEffect`, `useMemo`)
- **Build Tool:** Vite 5
- **Icons:** `react-icons` (`react-icons/fi`)
- **Styling:** Custom modular CSS3 (Navy Blue, White, and Light Gray design system)
- **Persistence:** Browser `window.localStorage`

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── ConfirmDialog.jsx
    │   ├── Dashboard.jsx
    │   ├── Navbar.jsx
    │   ├── SearchBar.jsx
    │   ├── Sidebar.jsx
    │   ├── StudentDetailModal.jsx
    │   ├── StudentForm.jsx
    │   └── StudentTable.jsx
    ├── styles/
    │   ├── App.css
    │   ├── Dashboard.css
    │   └── StudentForm.css
    └── utils/
        ├── storage.js
        └── validation.js
```

## Installation & Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (included with Node.js)

### Setup Steps

1. Clone or download the repository:
   ```bash
   git clone <repository-url>
   cd "Student Registration & Management App"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal (typically `http://localhost:5173`) in your browser.

### Production Build

To create and preview an optimized production bundle:

```bash
npm run build
npm run preview
```
