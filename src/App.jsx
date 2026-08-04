import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Builder from "./pages/Builder";
import SavedResumes from "./pages/SavedResumes";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/builder" element={<Builder />} />
        <Route path="/saved-resumes" element={<SavedResumes />} />
      </Routes>
    </>
  );
}

export default App;