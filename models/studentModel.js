const db = require ('../config/db');

// Retrieve all students (GET)
const getAllStudents = async () => {
    const [rows] = await db.execute('SELECT * FROM tbl_student');
    return rows;
}

// Retrieve a single student (GET)
const getStudentById = async (id) => {
    const [rows] = await db.execute(
        'SELECT * FROM tbl_student WHERE id = ?', 
        [id]
    );
    return rows[0];
};

// Add a new student (POST)
const addStudent = async (student) => {
    const { firstName, lastName, yearLevel, program } = student;
    const [result] = await db.execute(
        "INSERT INTO tbl_student (firstName, lastName, yearLevel, program) VALUES (?, ?, ?, ?)",
        [firstName, lastName, yearLevel, program]
    );
    return result;
};

// Update a student info (PUT)
const updateStudent = async (id, student) => {
    const { firstName, lastName, yearLevel, program } = student;
    const [result] = await db.execute(
        "UPDATE tbl_student SET firstName = ?, lastName = ?, yearLevel = ?, program = ? WHERE id = ?",
        [firstName, lastName, yearLevel, program, id]
    );
    return result;
};

// Update a student's status (PATCH)
const updateStudentStatus = async (id, status) => {
    const [result] = await db.execute(
        "UPDATE tbl_student SET status = ? WHERE id = ?",
        [status, id]
    );
    return result;
};  

// Delete a student (DELETE)
const deleteStudent = async (id) => {
    const [result] = await db.execute(
        "DELETE FROM tbl_student WHERE id = ?",
        [id]
    );
    return result;
};

module.exports = {
    getAllStudents,
    getStudentById,
    addStudent,
    updateStudent,
    updateStudentStatus,
    deleteStudent,
};