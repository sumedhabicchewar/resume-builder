
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md shadow-sm">
      <div className="w-full max-w-6xl mx-auto px-3 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">

        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 shrink-0"
        >
          ResumeCraft
        </Link>

        <div className="w-full sm:w-auto flex flex-wrap justify-center items-center gap-x-4 gap-y-3 sm:gap-5 lg:gap-8">

          <Link
            to="/"
            className="text-base sm:text-lg text-gray-700 font-medium hover:text-blue-600 transition"
          >
            Home
          </Link>

          <Link
            to="/builder"
            className="text-base sm:text-lg text-gray-700 font-medium hover:text-blue-600 transition"
          >
            Create Resume
          </Link>

          <Link
            to="/saved-resumes"
            className="text-base sm:text-lg text-gray-700 font-medium hover:text-blue-600 transition"
          >
            Saved Resumes
          </Link>

          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-medium transition shrink-0"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
