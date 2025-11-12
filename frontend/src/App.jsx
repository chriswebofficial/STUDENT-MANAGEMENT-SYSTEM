// import React, { useState, useEffect } from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Student from "./Student";
// import CreateStudent from "./CreateStudent";
// import UpdateStudent from "./UpdateStudent";
// import AdminLogin from "./AdminLogin";

// function App() {
//   const [darkMode, setDarkMode] = useState(false);
//   const [isAdmin, setIsAdmin] = useState(
//     localStorage.getItem("isAdmin") === "true"
//   );

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [darkMode]);

//   return (
//     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300">
//       <BrowserRouter>
//         {/* 🌙 Dark Mode Toggle */}
//         <div className="p-4 flex justify-end">
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300
//                        bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-800"
//           >
//             {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
//           </button>
//         </div>

//         <Routes>
//           {/* Default route → Admin login first */}
//           <Route path="/" element={<AdminLogin setIsAdmin={setIsAdmin} />} />

//           {/* Protected routes */}
//           <Route
//             path="/students"
//             element={
//               isAdmin ? <Student /> : <Navigate to="/" replace />
//             }
//           />
//           <Route
//             path="/create"
//             element={
//               isAdmin ? <CreateStudent /> : <Navigate to="/" replace />
//             }
//           />
//           <Route
//             path="/update/:id"
//             element={
//               isAdmin ? <UpdateStudent /> : <Navigate to="/" replace />
//             }
//           />

//           {/* Redirect unknown routes */}
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Student from "./Student";
import CreateStudent from "./CreateStudent";
import UpdateStudent from "./UpdateStudent";
import AdminLogin from "./AdminLogin";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false); // do NOT persist login in localStorage

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300">
      <BrowserRouter>
        {/* 🌙 Dark Mode Toggle */}
        <div className="p-4 flex justify-end">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300
                       bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-800"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <Routes>
          {/* Default route → Admin login first */}
          <Route path="/" element={<AdminLogin setIsAdmin={setIsAdmin} />} />

          {/* Protected routes with setIsAdmin prop for logout */}
          <Route
            path="/students"
            element={
              isAdmin ? <Student setIsAdmin={setIsAdmin} /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/create"
            element={
              isAdmin ? <CreateStudent setIsAdmin={setIsAdmin} /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/update/:id"
            element={
              isAdmin ? <UpdateStudent setIsAdmin={setIsAdmin} /> : <Navigate to="/" replace />
            }
          />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
