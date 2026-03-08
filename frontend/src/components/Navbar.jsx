import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <h1 className="text-xl font-bold">ABC Corp</h1>
          <div className="flex space-x-4">
            <Link
              to={`/${user.role}/dashboard`}
              className="hover:text-blue-200 transition"
            >
              Dashboard
            </Link>
            <Link to="/projects" className="hover:text-blue-200 transition">
              Projects
            </Link>
            {user.role === "manager" && (
              <>
                <Link to="/vendors" className="hover:text-blue-200 transition">
                  Vendors
                </Link>
                <Link to="/trainees" className="hover:text-blue-200 transition">
                  Trainees
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm">
            {user.name} ({user.role})
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
