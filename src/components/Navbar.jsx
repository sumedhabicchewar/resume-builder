import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
<nav className="bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">

        <Link
          to="/"
className="text-2xl font-bold text-blue-600"        >
          ResumeCraft
        </Link>


<div className="flex gap-8 items-center">
          <Link
  to="/"
  className="text-lg text-gray-700 font-medium hover:text-blue-600 transition"
>
  Home
</Link>


         <Link
  to="/builder"
  className="text-lg text-gray-700 font-medium hover:text-blue-600 transition"
>
  Create Resume
</Link>


          <Link
  to="/saved-resumes"
  className="text-lg text-gray-700 font-medium hover:text-blue-600 transition"
>
  Saved Resumes
</Link>


          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-medium transition"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;