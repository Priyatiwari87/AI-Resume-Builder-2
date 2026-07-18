import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/auth";

export default function Profile() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  if (!user) {
    return (
      <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold mb-4">No account found</h2>
        <p className="text-sm text-slate-600 mb-4">Please log in to see your profile.</p>
        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold mb-4">My Profile</h2>
      <div className="space-y-4 text-sm sm:text-base">
        <div>
          <p className="font-semibold text-slate-900">Name</p>
          <p className="text-slate-600">{user.name}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Email</p>
          <p className="text-slate-600">{user.email}</p>
        </div>
      </div>
      <div className="mt-6">
        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="px-5 py-3 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
