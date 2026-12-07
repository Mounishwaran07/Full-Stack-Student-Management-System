# Full-Stack Student Management System

A beginner-friendly **Node.js**, **Express.js**, and **MySQL** REST API for managing student records. This project connects directly to your existing `student_management` MySQL database and `students` table without recreating or deleting your data.

---

## Tech Stack

- **Node.js** — JavaScript runtime environment
- **Express.js** — Web framework for building REST APIs
- **MySQL** — Relational database (`student_management`)
- **mysql2** — MySQL client for Node.js with Promise and connection pool support
- **dotenv** — Loads sensitive credentials from a `.env` file
- **cors** — Enables Cross-Origin Resource Sharing

---

## Project Structure

```text
Student-Management-API/
├── config/
│   └── db.js                  # MySQL connection pool & startup connection test
├── controllers/
│   └── studentController.js   # Validation, database queries, and CRUD handlers
├── routes/
│   └── studentRoutes.js       # Express routes for /students
├── .env                       # Your private database credentials (ignored by Git)
├── .env.example               # Template showing required environment variables
├── .gitignore                 # Excludes node_modules and .env from Git
├── package.json               # Project dependencies and scripts
├── server.js                  # Express app setup and server startup
└── README.md                  # Setup and API documentation
```

---

## Prerequisites

1. **Node.js** (v18 or later recommended) and **npm** installed.
2. **MySQL Server** running locally (or remotely) with your existing database and table:
   - Database: `student_management`
   - Table: `students` with columns `id`, `name`, `register_no`, `email`, `phone`, `department`, `academic_year`.

---

## Step-by-Step Setup

### 1. Open the project folder in your terminal

```bash
cd Student-Management-API
```

### 2. Install dependencies

```bash
npm install
```

This installs `express`, `mysql2`, `dotenv`, `cors`, and `nodemon` (for development auto-restart).

### 3. Create your `.env` file

Copy `.env.example` into a new file named `.env`:

```bash
copy .env.example .env
```

*(On macOS/Linux, use `cp .env.example .env`.)*

Open `.env` and enter your actual MySQL Workbench connection details:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=student_management
```

> **Note:** Never commit `.env` to GitHub. It is already listed in `.gitignore`.

### 4. Start the server

For normal startup:

```bash
npm start
```

For development (auto-restarts when you save code changes):

```bash
npm run dev
```

If your MySQL credentials are valid, you will see:

```text
Connected to MySQL database: student_management
Server is running on http://localhost:3000
```

---

## API Endpoints

Base URL: `http://localhost:3000`

### 1. Health Check
- **GET** `/`
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Student Management REST API is running."
}
```

### 2. Register a New Student
- **POST** `/students`
- **Request Body (`application/json`)**:
```json
{
  "name": "Aarav Kumar",
  "register_no": "REG2026001",
  "email": "aarav.kumar@example.com",
  "phone": "9876543210",
  "department": "Computer Science",
  "academic_year": "2026-2027"
}
```
- **Success Response (`201 Created`)**:
```json
{
  "success": true,
  "message": "Student registered successfully.",
  "data": {
    "id": 1,
    "name": "Aarav Kumar",
    "register_no": "REG2026001",
    "email": "aarav.kumar@example.com",
    "phone": "9876543210",
    "department": "Computer Science",
    "academic_year": "2026-2027"
  }
}
```
- **Duplicate `register_no` (`409 Conflict`)**:
```json
{
  "success": false,
  "message": "A student with this register_no already exists."
}
```
- **Validation Error (`400 Bad Request`)**:
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    "email must be a valid email address."
  ]
}
```

### 3. Get All Students
- **GET** `/students`
- **Success Response (`200 OK`)**:
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 1,
      "name": "Aarav Kumar",
      "register_no": "REG2026001",
      "email": "aarav.kumar@example.com",
      "phone": "9876543210",
      "department": "Computer Science",
      "academic_year": "2026-2027"
    }
  ]
}
```

### 4. Get a Student by ID
- **GET** `/students/:id`
- **Success Response (`200 OK`)**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Aarav Kumar",
    "register_no": "REG2026001",
    "email": "aarav.kumar@example.com",
    "phone": "9876543210",
    "department": "Computer Science",
    "academic_year": "2026-2027"
  }
}
```
- **Invalid ID (`400 Bad Request`)**: Returned if `:id` is not a positive integer (e.g., `/students/abc`).
- **Not Found (`404 Not Found`)**: Returned if no student exists with that ID.

### 5. Update Student Details
- **PUT** `/students/:id`
- **Request Body (`application/json`)** (send all fields or only the fields you want to update):
```json
{
  "phone": "9123456780",
  "academic_year": "2027-2028"
}
```
- **Success Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Student updated successfully.",
  "data": {
    "id": 1,
    "name": "Aarav Kumar",
    "register_no": "REG2026001",
    "email": "aarav.kumar@example.com",
    "phone": "9123456780",
    "department": "Computer Science",
    "academic_year": "2027-2028"
  }
}
```
- **Possible Error Responses**:
  - `400 Bad Request` — Invalid student ID or invalid field values
  - `404 Not Found` — Student ID does not exist
  - `409 Conflict` — Updated `register_no` already belongs to another student

### 6. Delete a Student by ID
- **DELETE** `/students/:id`
- **Success Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Student deleted successfully.",
  "data": {
    "id": 1
  }
}
```
- **Possible Error Responses**:
  - `400 Bad Request` — Invalid student ID
  - `404 Not Found` — Student ID does not exist
