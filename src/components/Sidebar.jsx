import { LayoutDashboard, BookOpen, Upload, User, Users, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <div className="w-64 min-h-screen bg-blue-700 text-white p-5">
      <h1 className="text-2xl font-bold mb-6">LMS</h1>

      <ul className="space-y-3">
        <li>
          <Link to="/home" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
            <LayoutDashboard size={18} />
            Home
          </Link>
        </li>

        {user?.role === "teacher" ? (
          <>
            <li>
              <Link to="/teacher" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
                <LayoutDashboard size={18} />
                Teacher Dashboard
              </Link>
            </li>

            <li>
              <Link to="/mycourses" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
                <BookOpen size={18} />
                My Courses
              </Link>
            </li>

            <li>
              <Link to="/create-course" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
                <FileText size={18} />
                Create Course
              </Link>
            </li>

            <li>
              <Link to="/manage-uploads" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
                <Upload size={18} />
                Manage Uploads
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/student" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
                <FileText size={18} />
                My Courses
              </Link>
            </li>

            <li>
              <Link to="/student" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
                <BookOpen size={18} />
                Materials
              </Link>
            </li>
          </>
        )}

        <li>
          <Link to="/profile" className="flex items-center gap-3 px-3 py-2 hover:bg-blue-600 rounded-lg">
            <User size={18} />
            Profile
          </Link>
        </li>

        <li>
          {user ? (
            <button onClick={logout} className="w-full text-left px-3 py-2 hover:bg-blue-600 rounded-lg">
              Logout
            </button>
          ) : (
            <Link to="/" className="px-3 py-2 hover:bg-blue-600 rounded-lg block">
              Login
            </Link>
          )}
        </li>
      </ul>
    </div>
  );
}
