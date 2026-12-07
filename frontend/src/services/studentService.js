
const API_URL = 'http://localhost:5000/students';

// Convert MySQL response into React frontend format
const formatStudent = (student) => ({
    ...student,
    registerNumber: student.register_no,
    academicYear: student.academic_year,
});

// GET - Fetch all students
export const getStudents = async () => {
    const response = await fetch(API_URL);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch students');
    }

    return result.data.map(formatStudent);
};

// POST - Add a new student
export const addStudent = async (student) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: student.name,
            register_no: student.registerNumber,
            email: student.email,
            phone: student.phone,
            department: student.department,
            academic_year: student.academicYear,
            gender: student.gender,
            address: student.address,
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.join(' ') || result.message || 'Failed to add student'
        );
    }

    return formatStudent(result.data);
};

// PUT - Update student
export const updateStudent = async (id, student) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: student.name,
            register_no: student.registerNumber,
            email: student.email,
            phone: student.phone,
            department: student.department,
            academic_year: student.academicYear,
            gender: student.gender,
            address: student.address,
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.join(' ') || result.message || 'Failed to update student'
        );
    }

    return formatStudent(result.data);
};

// DELETE - Delete student
export const deleteStudent = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || 'Failed to delete student');
    }

    return result;
};
