import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Student({ setIsAdmin }) {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8081/students");
      setStudents(res.data);
    } catch (err) {
      console.error("❌ Error fetching students:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleLogout = () => {
    setIsAdmin(false);
    navigate("/");
  };

  const downloadPDF = () => {
    if (!students.length) return alert("No students to export!");

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Student List", 14, 22);

    const tableColumn = ["Name", "Email"];
    const tableRows = students.map((s) => [s.Name, s.Email]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 30,
      headStyles: { fillColor: [59, 130, 246], textColor: 255 },
      bodyStyles: { fontSize: 12 },
    });

    doc.save("students.pdf");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`http://localhost:8081/delete/${id}`);
      fetchStudents();
    } catch (err) {
      console.error("❌ Error deleting student:", err);
    }
  };

  const handleEdit = (student) => {
    navigate("/create", { state: { editStudent: student } });
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center py-10 px-4 transition-colors duration-300">
      <div className="w-full max-w-5xl bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-10 transition-colors duration-300">
        <h2 className="text-3xl md:text-4xl font-bold text-green-700 dark:text-green-400 mb-6 text-center">
          🎓 Student Management
        </h2>

        <div className="flex justify-end mb-4">
          <Link
            to="/create"
            className="bg-green-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-green-700 transition-all duration-200"
          >
            ➕ Add Student
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {students.length > 0 ? (
            students.map((student) => (
              <div
                key={student.ID}
                className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl shadow-md flex flex-col sm:flex-row justify-between items-start md:items-center transition-all"
              >
                <div className="flex flex-col gap-2 w-full sm:w-auto">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">
                    Name: {student.Name}
                  </span>
                  <span className="font-semibold text-gray-700 dark:text-gray-200">
                    Email: {student.Email}
                  </span>
                </div>
                <div className="flex gap-2 mt-2 sm:mt-0">
                  <button
                    onClick={() => handleEdit(student)}
                    className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(student.ID)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-gray-500 dark:text-gray-400 italic">
              No students found.
            </div>
          )}
        </div>

        <div className="flex justify-center mt-6">
          <button
            onClick={downloadPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300"
          >
            📄 Download List
          </button>
        </div>

        <div className="flex justify-center mt-6">
          <p
            onClick={handleLogout}
            className="text-red-600 font-semibold cursor-pointer hover:underline"
          >
            🔒 Logout
          </p>
        </div>
      </div>
    </div>
  );
}

export default Student;
