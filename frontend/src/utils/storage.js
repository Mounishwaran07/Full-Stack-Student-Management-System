export const STORAGE_KEY = 'edutrack_students_v1';

export const DEPARTMENTS = ['ECE', 'CSE', 'EEE', 'IT', 'MECH', 'CIVIL'];

export const DEPARTMENT_LABELS = {
  ECE: 'Electronics & Communication',
  CSE: 'Computer Science & Engineering',
  EEE: 'Electrical & Electronics',
  IT: 'Information Technology',
  MECH: 'Mechanical Engineering',
  CIVIL: 'Civil Engineering',
};

export const ACADEMIC_YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export const GENDERS = ['Male', 'Female', 'Other'];

export const SAMPLE_STUDENTS = [
  {
    id: 'stu-1001',
    name: 'Aarav Sharma',
    registerNumber: '2024CSE001',
    email: 'aarav.sharma@college.edu',
    phone: '9876543210',
    department: 'CSE',
    academicYear: '2nd Year',
    gender: 'Male',
    address: '42 Anna Salai, Guindy, Chennai, Tamil Nadu 600032',
    createdAt: '2026-08-12T09:30:00.000Z',
    updatedAt: '2026-08-12T09:30:00.000Z',
  },
  {
    id: 'stu-1002',
    name: 'Priya Nair',
    registerNumber: '2024ECE014',
    email: 'priya.nair@college.edu',
    phone: '9845012345',
    department: 'ECE',
    academicYear: '3rd Year',
    gender: 'Female',
    address: '18 MG Road, Indiranagar, Bengaluru, Karnataka 560038',
    createdAt: '2026-08-14T11:15:00.000Z',
    updatedAt: '2026-08-14T11:15:00.000Z',
  },
  {
    id: 'stu-1003',
    name: 'Karthik Rajendran',
    registerNumber: '2023MECH008',
    email: 'karthik.r@college.edu',
    phone: '9789054321',
    department: 'MECH',
    academicYear: '4th Year',
    gender: 'Male',
    address: '75 Race Course Road, Gopalapuram, Coimbatore 641018',
    createdAt: '2026-08-15T14:20:00.000Z',
    updatedAt: '2026-08-15T14:20:00.000Z',
  },
  {
    id: 'stu-1004',
    name: 'Sneha Reddy',
    registerNumber: '2025IT022',
    email: 'sneha.reddy@college.edu',
    phone: '9912345678',
    department: 'IT',
    academicYear: '1st Year',
    gender: 'Female',
    address: '104 Jubilee Hills, Road No. 10, Hyderabad 500033',
    createdAt: '2026-08-18T10:05:00.000Z',
    updatedAt: '2026-08-18T10:05:00.000Z',
  },
  {
    id: 'stu-1005',
    name: 'Vikramaditya Joshi',
    registerNumber: '2024EEE019',
    email: 'vikram.joshi@college.edu',
    phone: '9822098765',
    department: 'EEE',
    academicYear: '2nd Year',
    gender: 'Male',
    address: '29 FC Road, Shivajinagar, Pune, Maharashtra 411004',
    createdAt: '2026-08-20T16:45:00.000Z',
    updatedAt: '2026-08-20T16:45:00.000Z',
  },
  {
    id: 'stu-1006',
    name: 'Meera Krishnan',
    registerNumber: '2023CSE045',
    email: 'meera.krishnan@college.edu',
    phone: '9444123987',
    department: 'CSE',
    academicYear: '4th Year',
    gender: 'Female',
    address: '11 Besant Nagar, 4th Avenue, Chennai 600090',
    createdAt: '2026-08-22T08:50:00.000Z',
    updatedAt: '2026-08-22T08:50:00.000Z',
  },
  {
    id: 'stu-1007',
    name: 'Rohan Deshmukh',
    registerNumber: '2024CIVIL007',
    email: 'rohan.deshmukh@college.edu',
    phone: '9765432109',
    department: 'CIVIL',
    academicYear: '3rd Year',
    gender: 'Male',
    address: '56 Law College Road, Erandwane, Pune 411004',
    createdAt: '2026-08-25T13:10:00.000Z',
    updatedAt: '2026-08-25T13:10:00.000Z',
  },
  {
    id: 'stu-1008',
    name: 'Ananya Verma',
    registerNumber: '2025ECE031',
    email: 'ananya.verma@college.edu',
    phone: '9811223344',
    department: 'ECE',
    academicYear: '1st Year',
    gender: 'Female',
    address: '214 Sector 15, Noida, Uttar Pradesh 201301',
    createdAt: '2026-08-28T15:00:00.000Z',
    updatedAt: '2026-08-28T15:00:00.000Z',
  },
];

export function generateStudentId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `stu-${crypto.randomUUID()}`;
  }
  return `stu-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function loadStudents() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const initial = SAMPLE_STUDENTS.map((student) => ({ ...student }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }

    const fallback = SAMPLE_STUDENTS.map((student) => ({ ...student }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  } catch (error) {
    console.error('Failed to load students from LocalStorage:', error);
    return SAMPLE_STUDENTS.map((student) => ({ ...student }));
  }
}

export function saveStudents(students) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    return { ok: true };
  } catch (error) {
    console.error('Failed to save students to LocalStorage:', error);
    return {
      ok: false,
      error: 'Unable to save changes to browser LocalStorage. Storage may be full or disabled.',
    };
  }
}

export function resetSampleStudents() {
  const sampleCopy = SAMPLE_STUDENTS.map((student) => ({ ...student }));
  saveStudents(sampleCopy);
  return sampleCopy;
}
