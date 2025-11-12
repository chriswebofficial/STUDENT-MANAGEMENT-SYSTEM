import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function CreateStudent() {
  const navigate = useNavigate();
  const location = useLocation();
  const editStudent = location.state?.editStudent;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.Name);
      setEmail(editStudent.Email);
    }
  }, [editStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1️⃣ Create new student
      await axios.post("http://localhost:8081/create", { name, email });

      // 2️⃣ Delete old student if editing
      if (editStudent) {
        await axios.delete(`http://localhost:8081/delete/${editStudent.ID}`);
      }

      navigate("/students");
    } catch (err) {
      console.error("❌ Error saving student:", err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
          {editStudent ? "✏️ Edit Student" : "➕ Add New Student"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter student name"
              className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter student email"
              className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold"
          >
            {editStudent ? "Save Changes" : "Save Student"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/students")}
            className="w-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200 font-semibold"
          >
            Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateStudent;
