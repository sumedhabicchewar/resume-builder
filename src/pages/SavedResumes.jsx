import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SavedResumes() {
  const [resumes, setResumes] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
  }, []);


  const fetchResumes = async () => {
    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
"https://resume-builder-production-6bc9.up.railway.app/api/resumes",        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResumes(response.data);

    } catch (error) {
      console.log(error);
    }
  };


  const deleteResume = async (id) => {

    const deleteConfirm = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!deleteConfirm) {
      return;
    }


    try {

      const token = localStorage.getItem("token");


      await axios.delete(
`https://resume-builder-production-6bc9.up.railway.app/api/resumes/${id}`,        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      fetchResumes();

      alert("Resume Deleted Successfully");


    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };


  const editResume = (resume) => {

    navigate("/builder", {
      state: {
        resume,
      },
    });

  };


  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        Saved Resumes
      </h1>


      {resumes.length === 0 ? (

        <div className="text-center bg-white p-8 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold">
            No Saved Resumes Found
          </h2>

          <p className="text-gray-600 mt-2">
            Create your first resume now.
          </p>

        </div>


      ) : (

        resumes.map((resume) => (

          <div
            key={resume._id}
            className="bg-white rounded-xl shadow-md p-6 mb-4"
          >

            <h2 className="text-2xl font-bold">
              {resume.name}
            </h2>

            <p>{resume.email}</p>

            <p>{resume.degree}</p>

            <p>{resume.skills}</p>


            <div className="flex gap-3 mt-4">


              <button
                onClick={() => editResume(resume)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Edit
              </button>


              <button
                onClick={() => deleteResume(resume._id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Delete
              </button>


            </div>


          </div>

        ))

      )}


    </div>
  );
}


export default SavedResumes;