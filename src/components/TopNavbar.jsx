import { useNavigate } from "react-router-dom";

export function TopNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")); // user info read

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-card border-b shadow">
      <div>
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <p className="text-sm text-gray-500">
          Welcome back, {user?.name || "Guest"}!
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium">{user?.name || "Guest"}</p>
          <p className="text-xs text-gray-500">{user?.email || ""}</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
