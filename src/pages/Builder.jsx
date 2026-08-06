import { useState, useEffect } from "react";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

function Builder() {

  const location = useLocation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [college, setCollege] = useState("");
  const [degree, setDegree] = useState("");

  const [skills, setSkills] = useState("");

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [duration, setDuration] = useState("");

  const [projectName, setProjectName] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  const [summary, setSummary] = useState("");

  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const [photo, setPhoto] = useState(null);

  const [template, setTemplate] = useState("modern");

  const [editId, setEditId] = useState(null);
  useEffect(() => {

    const savedData = localStorage.getItem("resumeData");

    if (savedData) {

      const data = JSON.parse(savedData);

      setName(data.name || "");
      setEmail(data.email || "");
      setPhone(data.phone || "");

      setCollege(data.college || "");
      setDegree(data.degree || "");

      setSkills(data.skills || "");

      setCompany(data.company || "");
      setRole(data.role || "");
      setDuration(data.duration || "");

      setProjectName(data.projectName || "");
      setTechnologies(data.technologies || "");
      setProjectDescription(data.projectDescription || "");

      setSummary(data.summary || "");

      setGithub(data.github || "");
      setLinkedin(data.linkedin || "");

      setPhoto(data.photo || null);

      setTemplate(data.template || "modern");

    }

  }, []);
  useEffect(() => {

  if (location.state?.resume) {

    const data = location.state.resume;

    setEditId(data._id);
    setName(data.name || "");
    setEmail(data.email || "");
    setPhone(data.phone || "");

    setCollege(data.college || "");
    setDegree(data.degree || "");

    setSkills(data.skills || "");

    setCompany(data.company || "");
    setRole(data.role || "");
    setDuration(data.duration || "");

    setProjectName(data.projectName || "");
    setTechnologies(data.technologies || "");
    setProjectDescription(data.projectDescription || "");

    setSummary(data.summary || "");

    setGithub(data.github || "");
    setLinkedin(data.linkedin || "");

    setPhoto(data.photo || null);

    setTemplate(data.template || "modern");

  }

}, [location]);

  useEffect(() => {

    const resumeData = {

      name,
      email,
      phone,

      college,
      degree,

      skills,

      company,
      role,
      duration,

      projectName,
      technologies,
      projectDescription,

      summary,

      github,
      linkedin,

      photo,

      template,

    };

    localStorage.setItem(
      "resumeData",
      JSON.stringify(resumeData)
    );

  }, [

    name,
    email,
    phone,

    college,
    degree,

    skills,

    company,
    role,
    duration,

    projectName,
    technologies,
    projectDescription,

    summary,

    github,
    linkedin,

    photo,

    template

  ]);
const saveResume = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    const resumeData = {
      name,
      email,
      phone,
      college,
      degree,
      skills,
      company,
      role,
      duration,
      projectName,
      technologies,
      projectDescription,
      summary,
      github,
      linkedin,
      photo,
      template,
    };

    let response;

    if (editId) {
      response = await axios.put(
        `https://resume-builder-production-6bc9.up.railway.app/api/resumes/${editId}`,
        resumeData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } else {
      response = await axios.post(
        "https://resume-builder-production-6bc9.up.railway.app/api/resumes",
        resumeData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    }

    console.log(response.data);
    alert("Resume Saved Successfully");

  } catch (error) {
    console.log("FULL ERROR:", error);
    alert(error.response?.data?.message || "Something went wrong");
  }
};
    return (

<div className="min-h-screen bg-gray-50 p-4 md:p-8">
  <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
  Resume Builder
</h1>
  <p className="text-center text-gray-600 mb-8">
    Create a professional resume and showcase your skills
  </p>
   <Link to="/saved-resumes" className="block text-center mb-6" > <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition duration-300"> View Saved Resumes </button> </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">

        {/* Left Side */}

        <div className="bg-white rounded-2xl shadow-xl p-6">

  <TemplateSelector
    template={template}
    setTemplate={setTemplate}
  />

  <div className="mt-6">

            <ResumeForm

              name={name}
              setName={setName}

              email={email}
              setEmail={setEmail}

              phone={phone}
              setPhone={setPhone}

              college={college}
              setCollege={setCollege}

              degree={degree}
              setDegree={setDegree}

              skills={skills}
              setSkills={setSkills}

              company={company}
              setCompany={setCompany}

              role={role}
              setRole={setRole}

              duration={duration}
              setDuration={setDuration}

              projectName={projectName}
              setProjectName={setProjectName}

              technologies={technologies}
              setTechnologies={setTechnologies}

              projectDescription={projectDescription}
              setProjectDescription={setProjectDescription}

              summary={summary}
              setSummary={setSummary}

              github={github}
              setGithub={setGithub}

              linkedin={linkedin}
              setLinkedin={setLinkedin}

              photo={photo}
              setPhoto={setPhoto}

            />

            <div className="mt-6 flex justify-center">

            <button
  onClick={saveResume}
  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition duration-300"
>
  Save Resume
</button>
            </div>

          </div>

        </div>

        {/* Right Side */}

       <div className="bg-white rounded-2xl shadow-xl p-6">

          <ResumePreview

            template={template}

            name={name}
            email={email}
            phone={phone}

            college={college}
            degree={degree}

            skills={skills}

            company={company}
            role={role}
            duration={duration}

            projectName={projectName}
            technologies={technologies}
            projectDescription={projectDescription}

            summary={summary}

            github={github}
            linkedin={linkedin}

            photo={photo}

          />

        </div>

      </div>

    </div>

  );

}

export default Builder;