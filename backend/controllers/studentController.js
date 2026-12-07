
const { pool } = require('../config/db');

const STUDENT_COLUMNS = [
  'name',
  'register_no',
  'email',
  'phone',
  'department',
  'academic_year',
  'gender',
  'address',
];

const FIELD_LIMITS = {
  name: 100,
  register_no: 30,
  email: 100,
  phone: 15,
  department: 50,
  academic_year: 20,
  gender: 20,
  address: 255,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,14}$/;

function parseStudentId(rawId) {
  if (typeof rawId !== 'string' || !/^\d+$/.test(rawId.trim())) {
    return null;
  }

  const parsed = Number(rawId.trim());

  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    return null;
  }

  return parsed;
}

function validateStudentPayload(body, { requireAll }) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      errors: ['Request body must be a JSON object.'],
      data: null,
    };
  }

  const errors = [];
  const sanitized = {};

  for (const field of STUDENT_COLUMNS) {
    const hasField = Object.prototype.hasOwnProperty.call(body, field);

    if (!hasField) {
      if (requireAll) {
        errors.push(`${field} is required.`);
      }
      continue;
    }

    const rawValue = body[field];

    if (typeof rawValue !== 'string') {
      errors.push(`${field} must be a string.`);
      continue;
    }

    const trimmed = rawValue.trim();

    if (!trimmed) {
      errors.push(`${field} cannot be empty.`);
      continue;
    }

    const maxLen = FIELD_LIMITS[field];

    if (trimmed.length > maxLen) {
      errors.push(`${field} must be at most ${maxLen} characters.`);
      continue;
    }

    if (field === 'email' && !EMAIL_REGEX.test(trimmed)) {
      errors.push('email must be a valid email address.');
      continue;
    }

    if (field === 'phone' && !PHONE_REGEX.test(trimmed)) {
      errors.push(
        'phone must contain 7 to 15 valid phone characters (digits, +, -, spaces, parentheses).'
      );
      continue;
    }

    sanitized[field] = trimmed;
  }

  if (
    !requireAll &&
    Object.keys(sanitized).length === 0 &&
    errors.length === 0
  ) {
    errors.push(
      `Provide at least one updatable field: ${STUDENT_COLUMNS.join(', ')}.`
    );
  }

  if (errors.length > 0) {
    return { errors, data: null };
  }

  return { errors: null, data: sanitized };
}

function isDuplicateEntryError(err) {
  return err && (err.code === 'ER_DUP_ENTRY' || err.errno === 1062);
}

// POST /students - Register a new student
async function createStudent(req, res, next) {
  try {
    const { errors, data } = validateStudentPayload(req.body, {
      requireAll: true,
    });

    if (errors) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const insertSql = `
      INSERT INTO students
      (name, register_no, email, phone, department, academic_year, gender, address)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      data.name,
      data.register_no,
      data.email,
      data.phone,
      data.department,
      data.academic_year,
      data.gender,
      data.address,
    ];

    const [result] = await pool.execute(insertSql, params);

    const [rows] = await pool.execute(
      `SELECT id, name, register_no, email, phone, department,
       academic_year, gender, address
       FROM students WHERE id = ?`,
      [result.insertId]
    );

    return res.status(201).json({
      success: true,
      message: 'Student registered successfully.',
      data: rows[0],
    });
  } catch (err) {
    if (isDuplicateEntryError(err)) {
      return res.status(409).json({
        success: false,
        message: 'A student with this register_no already exists.',
      });
    }

    return next(err);
  }
}

// GET /students - Retrieve all students
async function getAllStudents(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, register_no, email, phone, department,
       academic_year, gender, address
       FROM students ORDER BY id ASC`
    );

    return res.status(200).json({
      success: true,
      count: rows.length,
      data: rows,
    });
  } catch (err) {
    return next(err);
  }
}

// GET /students/:id - Retrieve a single student
async function getStudentById(req, res, next) {
  try {
    const studentId = parseStudentId(req.params.id);

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID. ID must be a positive integer.',
      });
    }

    const [rows] = await pool.execute(
      `SELECT id, name, register_no, email, phone, department,
       academic_year, gender, address
       FROM students WHERE id = ?`,
      [studentId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${studentId} not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /students/:id - Update student details
async function updateStudent(req, res, next) {
  try {
    const studentId = parseStudentId(req.params.id);

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID. ID must be a positive integer.',
      });
    }

    const { errors, data } = validateStudentPayload(req.body, {
      requireAll: false,
    });

    if (errors) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const [existingRows] = await pool.execute(
      'SELECT id FROM students WHERE id = ?',
      [studentId]
    );

    if (existingRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${studentId} not found.`,
      });
    }

    const fieldsToUpdate = Object.keys(data);

    const setClause = fieldsToUpdate
      .map((field) => `${field} = ?`)
      .join(', ');

    const values = [
      ...fieldsToUpdate.map((field) => data[field]),
      studentId,
    ];

    await pool.execute(
      `UPDATE students SET ${setClause} WHERE id = ?`,
      values
    );

    const [updatedRows] = await pool.execute(
      `SELECT id, name, register_no, email, phone, department,
       academic_year, gender, address
       FROM students WHERE id = ?`,
      [studentId]
    );

    return res.status(200).json({
      success: true,
      message: 'Student updated successfully.',
      data: updatedRows[0],
    });
  } catch (err) {
    if (isDuplicateEntryError(err)) {
      return res.status(409).json({
        success: false,
        message: 'A student with this register_no already exists.',
      });
    }

    return next(err);
  }
}

// DELETE /students/:id - Delete a student
async function deleteStudent(req, res, next) {
  try {
    const studentId = parseStudentId(req.params.id);

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID. ID must be a positive integer.',
      });
    }

    const [result] = await pool.execute(
      'DELETE FROM students WHERE id = ?',
      [studentId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${studentId} not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Student deleted successfully.',
      data: { id: studentId },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
