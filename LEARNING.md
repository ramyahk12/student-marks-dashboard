# Learning Notes – Student Marks Dashboard

While building this project, I learned and practised the following React concepts:

## 1. React Components
I learned how to divide an application into smaller, reusable components.

Components used:
- `App.jsx` – Main component that manages application data and functionality.
- `StudentTable.jsx` – Displays student records and results.
- `AddStudentForm.jsx` – Allows users to add new student records.
- `Summary.jsx` – Displays student performance statistics.

## 2. Props
I learned how to pass data and functions from a parent component to child components using props.

For example, student records and delete functions are passed from `App.jsx` to `StudentTable.jsx`.

## 3. useState Hook
I used the `useState` hook to manage changing data in the application, such as:
- Student records
- Search input
- Selected class
- Sorting order
- Form input values

## 4. useEffect Hook
I used `useEffect` to save student data to browser localStorage whenever the student records change.

## 5. Array Methods
I practised JavaScript array methods:
- `map()` – To display student records.
- `filter()` – To search and filter students.
- `reduce()` – To calculate total and average marks.
- `sort()` – To arrange students by total marks.
- `every()` – To check whether a student passed all subjects.

## 6. Form Handling and Validation
I learned how to handle form inputs, validate student details, check marks between 0 and 100, and add new student records.

## 7. Conditional Rendering
I used conditional rendering to display Pass or Fail results and show a message when no students match the search or filter.

## 8. localStorage
I learned how to store and retrieve student records using browser localStorage so that added and deleted records remain saved after refreshing the page.

## 9. JSON Data
I learned how to import student records from an external JSON file instead of manually entering all the initial data.

## Conclusion
This project helped me improve my understanding of React components, props, hooks, JavaScript array methods, form handling, data management, and building interactive user interfaces.