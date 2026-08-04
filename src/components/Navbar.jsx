import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">

      <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          ResumeCraft 
        </Link>


        <div className="flex gap-6 items-center">

          <Link
            to="/"
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            Home
          </Link>


          <Link
            to="/builder"
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            Create Resume
          </Link>


          <Link
            to="/saved-resumes"
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            Saved Resumes
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;