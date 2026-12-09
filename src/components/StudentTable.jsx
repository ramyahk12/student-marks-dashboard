
function StudentTable({
  students,
  subjects,
  passMarkPerSubject,
  maxMarksPerSubject,
  onDelete
}) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Class</th>

            {subjects.map((subject) => (
              <th key={subject}>
                {subject.charAt(0).toUpperCase() + subject.slice(1)}
              </th>
            ))}

            <th>Total</th>
            <th>Percentage</th>
            <th>Result</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => {
            const total = subjects.reduce(
              (sum, subject) => sum + Number(student.marks[subject]),
              0
            );

            const maxTotal = subjects.length * maxMarksPerSubject;

            const percentage = (total / maxTotal) * 100;

            const isPassed = subjects.every(
              (subject) =>
                Number(student.marks[subject]) >= passMarkPerSubject
            );

            return (
              <tr
                key={student.id}
                className={isPassed ? "pass-row" : "fail-row"}
              >
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.class}</td>

                {subjects.map((subject) => (
                  <td key={subject}>{student.marks[subject]}</td>
                ))}

                <td>{total}</td>
                <td>{percentage.toFixed(2)}%</td>

                <td>
                  <span className={isPassed ? "pass-badge" : "fail-badge"}>
                    {isPassed ? "Pass" : "Fail"}
                  </span>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
