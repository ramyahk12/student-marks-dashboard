
import { useState } from "react";

function AddStudentForm({ subjects, classes, onAdd }) {
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState(classes[0] || "");
  const [marks, setMarks] = useState({});
  const [error, setError] = useState("");

  // Update marks whenever the user types
  const handleMarkChange = (subject, value) => {
    setMarks((previousMarks) => ({
      ...previousMarks,
      [subject]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Please enter the student's name.");
      return;
    }

    if (!studentClass) {
      setError("Please select a class.");
      return;
    }

    for (const subject of subjects) {
      const mark = marks[subject];

      if (mark === undefined || mark.trim() === "") {
        setError(`Please enter marks for ${subject}.`);
        return;
      }

      const numericMark = Number(mark);

      if (
        !Number.isFinite(numericMark) ||
        numericMark < 0 ||
        numericMark > 100
      ) {
        setError(`Marks for ${subject} must be between 0 and 100.`);
        return;
      }
    }

    const newStudent = {
      name: name.trim(),
      class: studentClass,
      marks: Object.fromEntries(
        subjects.map((subject) => [subject, Number(marks[subject])])
      ),
    };

    onAdd(newStudent);

    // Clear the form after successful submission
    setName("");
    setStudentClass(classes[0] || "");
    setMarks({});
    setError("");
  };

  return (
    <div className="form-container">
      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Class</label>
          <select
            value={studentClass}
            onChange={(event) => setStudentClass(event.target.value)}
          >
            {classes.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>

        <div className="marks-inputs">
          {subjects.map((subject) => (
            <div className="form-group" key={subject}>
              <label>{subject.charAt(0).toUpperCase() + subject.slice(1)}</label>
              <input
                type="number"
                placeholder="0 - 100"
                min="0"
                max="100"
                value={marks[subject] ?? ""}
                onChange={(event) =>
                  handleMarkChange(subject, event.target.value)
                }
              />
            </div>
          ))}
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="add-btn">
          Add Student
        </button>
      </form>
    </div>
  );
}

export default AddStudentForm;
