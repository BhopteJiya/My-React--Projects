import React, { useState } from "react";

const StudentList = () => {
  const [students] = useState([
    { id: 1, name: "Aman", marks: 45 },
    { id: 2, name: "Priya", marks: 80 },
    { id: 3, name: "Raj", marks: 60 },
    { id: 4, name: "Simran", marks: 100 },
     { id: 1, name: "Aman", marks: 65 },
    { id: 2, name: "Priya", marks: 90 },
    { id: 3, name: "Raj", marks: 80 },
    { id: 4, name: "Simran", marks: 30 },
  ]);

  // filter students who passed
  const passedStudents = students.filter((student) => student.marks >= 50);

  return (
    <div>
      <h2>Passed Students</h2>
      <ul>
        {passedStudents.map((student) => (
          <li key={student.id}>
            {student.name} - {student.marks}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
