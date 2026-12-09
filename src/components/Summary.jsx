
function Summary({
  students,
  subjects,
  passMarkPerSubject,
  maxMarksPerSubject
}) {
  const totalStudents = students.length;

  const getTotal = (student) => {
    return subjects.reduce(
      (sum, subject) => sum + Number(student.marks[subject]),
      0
    );
  };

  const isPassed = (student) => {
    return subjects.every(
      (subject) =>
        Number(student.marks[subject]) >= passMarkPerSubject
    );
  };

  const passedStudents = students.filter(isPassed).length;

  const failedStudents = totalStudents - passedStudents;

  const averageTotal =
    totalStudents > 0
      ? students.reduce((sum, student) => sum + getTotal(student), 0) /
        totalStudents
      : 0;

  const topper =
    totalStudents > 0
      ? students.reduce((top, student) =>
          getTotal(student) > getTotal(top) ? student : top
        )
      : null;

  return (
    <div className="summary-container">
      <div className="summary-card">
        <h3>Students Shown</h3>
        <p>{totalStudents}</p>
      </div>

      <div className="summary-card">
        <h3>Passed</h3>
        <p className="passed-text">{passedStudents}</p>
      </div>

      <div className="summary-card">
        <h3>Failed</h3>
        <p className="failed-text">{failedStudents}</p>
      </div>

      <div className="summary-card">
        <h3>Average Total</h3>
        <p>{averageTotal.toFixed(2)} / {subjects.length * maxMarksPerSubject}</p>
      </div>

      <div className="summary-card">
        <h3>Topper</h3>
        <p>{topper ? topper.name : "N/A"}</p>
        <small>
          {topper ? `${getTotal(topper)} marks` : "No students"}
        </small>
      </div>
    </div>
  );
}

export default Summary;
