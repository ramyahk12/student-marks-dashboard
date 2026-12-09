
import { useState, useEffect } from "react";
import "./App.css";
import initialData from "./data/students.json";

import StudentTable from "./components/StudentTable";
import Summary from "./components/Summary";
import AddStudentForm from "./components/AddStudentForm";

function App() {
  // Load saved students or use the original JSON data
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");

    return savedStudents
      ? JSON.parse(savedStudents)
      : initialData.students;
  });

  // Save student data whenever the list changes
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Store search text
  const [searchTerm, setSearchTerm] = useState("");

  // Store selected class
  const [selectedClass, setSelectedClass] = useState("All classes");

  // Store sorting order
  const [sortOrder, setSortOrder] = useState("original");

  // Get classes from the original JSON data
  const classes = [
    ...new Set(initialData.students.map((student) => student.class)),
  ].sort();

  // Calculate total marks
  const getTotal = (student) => {
    return initialData.subjects.reduce(
      (sum, subject) => sum + Number(student.marks[subject]),
      0
    );
  };

  // Search and filter students
  const filteredStudents = students.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesClass =
      selectedClass === "All classes" ||
      student.class === selectedClass;

    return matchesName && matchesClass;
  });

  // Sort students without changing the original array
  const displayedStudents = [...filteredStudents];

  if (sortOrder === "highest") {
    displayedStudents.sort(
      (a, b) => getTotal(b) - getTotal(a)
    );
  } else if (sortOrder === "lowest") {
    displayedStudents.sort(
      (a, b) => getTotal(a) - getTotal(b)
    );
  }

  // Change sorting order
  const handleSort = () => {
    setSortOrder((currentOrder) => {
      if (currentOrder === "original") return "highest";
      if (currentOrder === "highest") return "lowest";
      return "original";
    });
  };

  // Add a new student
  const handleAddStudent = (newStudent) => {
    setStudents((previousStudents) => {
      const newId =
        Math.max(0, ...previousStudents.map((student) => student.id)) + 1;

      return [
        ...previousStudents,
        {
          ...newStudent,
          id: newId,
        },
      ];
    });
  };

  // Delete a student
  const handleDeleteStudent = (studentId) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== studentId)
    );
  };

  // Sorting button labels
  const sortLabel = {
    original: "Original Order",
    highest: "Highest Total First",
    lowest: "Lowest Total First",
  };

  return (
    <div className="app-container">
      <header className="dashboard-header">
        <h1>Student Marks Dashboard</h1>
        <p>Manage student marks, results and performance</p>
      </header>

      {/* Add student form */}
      <AddStudentForm
        subjects={initialData.subjects}
        classes={classes}
        onAdd={handleAddStudent}
      />

      {/* Summary section */}
      <Summary
        students={displayedStudents}
        subjects={initialData.subjects}
        passMarkPerSubject={initialData.passMarkPerSubject}
        maxMarksPerSubject={initialData.maxMarksPerSubject}
      />

      {/* Search, class filter and sorting */}
      <div className="controls-container">
        <input
          type="text"
          placeholder="Search student by name..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={selectedClass}
          onChange={(event) => setSelectedClass(event.target.value)}
        >
          <option value="All classes">All classes</option>

          {classes.map((className) => (
            <option key={className} value={className}>
              {className}
            </option>
          ))}
        </select>

        <button className="sort-btn" onClick={handleSort}>
          Sort: {sortLabel[sortOrder]}
        </button>
      </div>

      {/* Student table */}
      <h2>Student Records</h2>

      {displayedStudents.length > 0 ? (
        <StudentTable
          students={displayedStudents}
          subjects={initialData.subjects}
          passMarkPerSubject={initialData.passMarkPerSubject}
          maxMarksPerSubject={initialData.maxMarksPerSubject}
          onDelete={handleDeleteStudent}
        />
      ) : (
        <p className="no-results">No students found</p>
      )}

      <footer>
        <p>Student Marks Dashboard | React Project</p>
      </footer>
    </div>
  );
}

export default App;
