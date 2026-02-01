import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Profile</h1>
          <button onClick={logout} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Logout
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow max-w-md">
          <h2 className="text-lg font-bold mb-4">User Information</h2>
          <div className="space-y-3">
            <div>
              <label className="font-semibold">Email:</label>
              <p className="text-gray-600">{user?.email}</p>
            </div>
            <div>
              <label className="font-semibold">Role:</label>
              <p className="text-gray-600 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
