import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import StudentsList from "./pages/StudentsList.jsx";
import StudentForm from "./pages/StudentForm.jsx";
import StudentDetail from "./pages/StudentDetail.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 900, margin: "20px auto", padding: 16 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/students" />} />
          <Route path="/students" element={<StudentsList />} />
          <Route path="/students/new" element={<StudentForm />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/students/:id/edit" element={<StudentForm />} />
        </Routes>
      </div>
    </>
  );
}
