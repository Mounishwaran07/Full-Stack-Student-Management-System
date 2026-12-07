# Full-Stack Student Management System

A full-stack web application for managing student records, built using React.js, Node.js, Express.js, and MySQL.

The application provides an interface for registering, viewing, updating, deleting, searching, and filtering student records with persistent MySQL database storage.

## Features

- Student registration
- View all registered students
- Update student information
- Delete student records
- Search students by name or register number
- Filter students by department and academic year
- View detailed student information
- Gender and address management
- MySQL database integration
- Data persistence after browser refresh

## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- cors

## Project Structure

```text
Full-Stack-Student-Management-System/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Prerequisites

- Node.js and npm
- MySQL Server
- MySQL Workbench
- Git

## Database Configuration

Database name: `student_management`

Table name: `students`

Student fields:

- id
- name
- register_no
- email
- phone
- department
- academic_year
- gender
- address

Make sure your MySQL database and students table are configured before starting the application.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Mounishwaran07/Full-Stack-Student-Management-System.git
cd Full-Stack-Student-Management-System
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure your own database credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
```

Never upload your `.env` file to GitHub.

Start the backend:

```bash
npm start
```

Backend URL: `http://localhost:5000`

### 3. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

Open the frontend URL in your browser to use the application.

## API Endpoints

Base URL: `http://localhost:5000/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| GET | /students/:id | Get student by ID |
| POST | /students | Register a student |
| PUT | /students/:id | Update student details |
| DELETE | /students/:id | Delete a student |

## Application Workflow

1. User opens the React frontend.
2. Frontend sends HTTP requests to the Express backend.
3. Backend processes requests through controllers and routes.
4. MySQL stores and retrieves student information.
5. Backend sends responses to the frontend.
6. React updates the displayed student records.

## Future Improvements

- User authentication
- Admin dashboard enhancements
- Cloud database integration
- Online deployment

## Author

**Mounishwaran R**

Electronics and Communication Engineering Student

GitHub: [Mounishwaran07](https://github.com/Mounishwaran07)

## License

This project is created for educational and internship purposes.
