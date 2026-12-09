# Student Marks Dashboard

A React-based Student Marks Dashboard to manage student records, calculate marks, track results, and view overall class performance.

## Features

- Display student records in a table.
- Calculate total marks and percentage automatically.
- Identify students as Pass or Fail.
- A student passes only when they score at least 35 marks in every subject.
- Search students by name (case-insensitive).
- Filter students by class.
- Sort students by total marks.
- Add new student records with input validation.
- Delete student records.
- Display summary information:
  - Total students
  - Passed students
  - Failed students
  - Average total marks
  - Topper
- Save student data using browser localStorage.
- Display an empty state when no matching students are found.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Browser localStorage

## Project Structure

```text
student-marks-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── AddStudentForm.jsx
│   │   ├── StudentTable.jsx
│   │   └── Summary.jsx
│   ├── data/
│   │   └── students.json
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd student-marks-dashboard
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

## Marks Calculation

- Maximum marks per subject: 100
- Number of subjects: 4
- Maximum total marks: 400
- Passing marks per subject: 35
- Percentage = (Total Marks / 400) × 100

## Data Storage

The initial student records are loaded from `students.json`. Added and deleted student records are saved in browser localStorage so that changes remain available after refreshing the page.

## Project Status

Completed as a React assignment project.