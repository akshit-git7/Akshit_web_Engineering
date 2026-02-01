import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-400">
      <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-4">Welcome to LMS</h1>
        <p className="mb-6">A lightweight learning management demo.</p>

        {!user ? (
          <div className="flex justify-center gap-4">
            <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Login</Link>
            <Link to="/signup" className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg">Sign up</Link>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <p className="font-medium">Signed in as {user.email} ({user.role})</p>
            {user.role === "teacher" ? (
              <Link to="/teacher" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Go to Teacher Dashboard</Link>
            ) : (
              <Link to="/student" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Go to Student Dashboard</Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
