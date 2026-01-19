const express = require("express");
const router = express.Router();

const {
    getStudents,
    getStudent,
    addStudent,
    updateStudent,
    updateStudentStatus,
    deleteStudent
} = require("../controller/studentsController");

router.get("/students", getStudents);
router.get("/students/:id", getStudent);
router.post("/students", addStudent);
router.put("/students/:id", updateStudent);
router.patch("/students/:id/status", updateStudentStatus);
router.delete("/students/:id", deleteStudent);

module.exports = router;