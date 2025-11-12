import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "",       // your MySQL password
  database: "crud",   // your database name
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
  if (!username || !password)
    return res.status(400).json({ success: false, message: "Username and password required" });

  const sql = "SELECT * FROM admin WHERE username = ? AND password = ?";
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
    return res.json(data);
  });
});

// Get single student
app.get("/student/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM student WHERE ID = ?", [id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data[0]); // return single student object
  });
});

// Create student
app.post("/create", (req, res) => {
  const { Name, Email } = req.body;
  if (!Name || !Email) return res.status(400).json({ message: "Name and email are required" });

  db.query("INSERT INTO student (Name, Email) VALUES (?, ?)", [Name, Email], (err, result) => {
    if (err) return res.status(500).json(err);
    return res.json({ message: "✅ Student created successfully", id: result.insertId });
  });
});

// Update student
app.put("/update/:id", (req, res) => {
  const { id } = req.params;
  const { Name, Email } = req.body;
  db.query("UPDATE student SET Name = ?, Email = ? WHERE ID = ?", [Name, Email, id], (err) => {
    if (err) return res.status(500).json(err);
    return res.json({ message: "✏️ Student updated successfully" });
  });
});

// Delete student
app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM student WHERE ID = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    return res.json({ message: "🗑️ Student deleted successfully" });
  });
});

// Root
app.get("/", (req, res) => res.send("🚀 Backend running successfully!"));

// Start server
app.listen(8081, () => console.log("🚀 Server running on http://localhost:8081"));
