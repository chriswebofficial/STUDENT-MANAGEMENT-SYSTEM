Student Management System

A simple React + Express + MySQL Student Management System with admin login, create, edit, delete, and PDF export features.

This system is designed so that editing a student creates a new entry and deletes the old one. IDs are hidden in the UI.

Features

Admin login authentication

Add new students

Edit students (duplicates new data and deletes old student)

Delete students

Download students as PDF (Name + Email only)

Logout functionality

Responsive UI using Tailwind CSS

Dark/Light mode support

Technologies

Frontend: ReactJS, Tailwind CSS, React Router

Backend: Node.js, Express, MySQL

Other libraries: Axios, jsPDF, jsPDF-AutoTable

Backend Setup

Install dependencies:

npm install express mysql cors


Configure MySQL database:

CREATE DATABASE crud;

USE crud;

CREATE TABLE admin (
    ID INT(11) NOT NULL AUTO_INCREMENT,
    username VARCHAR(50),
    password VARCHAR(50),
    PRIMARY KEY(ID)
);

INSERT INTO admin (username, password) VALUES ('admin', 'admin123');

CREATE TABLE student (
    ID INT(11) NOT NULL AUTO_INCREMENT,
    Name VARCHAR(50),
    Email VARCHAR(50),
    PRIMARY KEY(ID)
);


Backend server (server.js):

import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud",
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
    process.exit(1);
  }
  console.log("✅ Connected to MySQL database");
});

// Admin login
app.post("/admin/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM admin WHERE username=? AND password=?";
  db.query(sql, [username, password], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    if (results.length > 0) return res.json({ success: true, message: "Login successful" });
    return res.status(401).json({ success: false, message: "Invalid username or password" });
  });
});

// Get all students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM student", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

// Create student
app.post("/create", (req, res) => {
  const { name, email } = req.body;
  db.query("INSERT INTO student (Name, Email) VALUES (?, ?)", [name, email], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "✅ Student created successfully", id: result.insertId });
  });
});

// Delete student
app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM student WHERE ID=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "🗑️ Student deleted successfully" });
  });
});

app.listen(8081, () => {
  console.log("🚀 Server running on http://localhost:8081");
});

Frontend Setup

Install dependencies:

npm install react-router-dom axios jspdf jspdf-autotable


Routes:

Path	Component	Description
/	Login	Admin login page
/students	Student	List students, edit/delete
/create	CreateStudent	Add new or edit student

Key behaviors:

Edit student → Opens CreateStudent form with prefilled data → On save, creates new student and deletes old student automatically.

Download PDF → Only Name and Email shown.

Logout → Returns to login page.

Admin Login

Username: admin

Password: admin123

Notes

Student IDs are hidden from the UI.

Always use the Edit button to update a student. This prevents ID conflicts and maintains PDF export integrity.

PDF export generates a clean table of Name + Email.

Supports light/dark mode via Tailwind classes.

This README now fully reflects your latest workflow and system behavior.



```
└── 📁Backend
    ├── package-lock.json
    ├── package.json
    └── server.js
```
└── 📁frontend
    └── 📁public
        ├── vite.svg
    └── 📁src
        └── 📁assets
            ├── react.svg
        ├── AdminLogin.jsx
        ├── App.jsx
        ├── CreateStudent.jsx
        ├── index.css
        ├── main.jsx
        ├── Student.jsx
        ├── UpdateStudent.jsx
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.js
    ├── README.md
    ├── tailwind.config.js
    └── vite.config.js
```