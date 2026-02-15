// import "./app.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import CreateCourse from "./pages/CreateCourse";
import MyCourses from "./pages/MyCourses";
import ManageUploads from "./pages/ManageUploads";
import { AuthProvider } from "./context/AuthContext";
import { CoursesProvider } from "./context/CourseContext";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CoursesProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/Student-dashboard" element={<StudentDashboard />}/>
          <Route path="/Teacher-dashboard" element={<TeacherDashboard />}/>
          <Route path="/create-course" element={<CreateCourse />}/>
          <Route path="/mycourses" element={<MyCourses />}/>
          <Route path="/manage-uploads" element={<ManageUploads />}/>
        </Routes>
        </CoursesProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
