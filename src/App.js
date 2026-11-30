
import React, { useState } from 'react';
import './App.css';

function App() {

  const [student, setStudent] = useState({
    roll: '',
    name: '',
    email: '',
    branch: '',
    mobile: ''
  });

  const [students, setStudents] = useState([]);

  const [error, setError] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !student.roll ||
      !student.name ||
      !student.email ||
      !student.branch ||
      !student.mobile
    ) {
      setError('Please fill all the fields');
      return;
    }

    if (!/^\d{10}$/.test(student.mobile)) {
      setError('Mobile number must contain 10 digits');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
      setError('Enter a valid email address');
      return;
    }

    const duplicate = students.some(
      (s) => s.roll === student.roll
    );

    if (duplicate) {
      setError('Roll number already exists');
      return;
    }

    setStudents([...students, student]);

    setStudent({
      roll: '',
      name: '',
      email: '',
      branch: '',
      mobile: ''
    });

    setError('');
  };

  return (
    <div className="container">

      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="roll"
          placeholder="Roll Number"
          value={student.roll}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={student.email}
          onChange={handleChange}
          required
        />

        <select
          name="branch"
          value={student.branch}
          onChange={handleChange}
          required
        >
          <option value="">Select Branch</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="Data Science">Data Science</option>
          <option value="Mechanical">Mechanical</option>
        </select>

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number"
          value={student.mobile}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Register Student
        </button>

        {error && <p className="error">{error}</p>}

      </form>

      <h2>Registered Students</h2>

      <table>
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Email</th>
            <th>Branch</th>
            <th>Mobile</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, index) => (
            <tr key={index}>
              <td>{s.roll}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.branch}</td>
              <td>{s.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
