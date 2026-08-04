
import { useState } from "react";
import {
  User,
  GraduationCap,
  Code2,
  Briefcase,
  FolderGit2,
  FileText,
  Link,
  Camera
} from "lucide-react";


function ResumeForm({

  name,
  setName,

  email,
  setEmail,

  phone,
  setPhone,


  college,
  setCollege,

  degree,
  setDegree,


  skills,
  setSkills,


  company,
  setCompany,

  role,
  setRole,

  duration,
  setDuration,


  projectName,
  setProjectName,

  technologies,
  setTechnologies,

  projectDescription,
  setProjectDescription,


  summary,
  setSummary,


  github,
  setGithub,

  linkedin,
  setLinkedin,


  photo,
  setPhoto,

}) {


  const [errors, setErrors] = useState({});



  const handlePhotoChange = (e) => {

    const file = e.target.files[0];

    if(file){

      setPhoto(URL.createObjectURL(file));

    }

  };




  const validateForm = () => {

    let newErrors = {};


    if(!name.trim()){
      newErrors.name = "Name is required";
    }


    if(!email.trim()){

      newErrors.email = "Email is required";

    }
    else if(
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ){

      newErrors.email = "Enter valid email";

    }



    if(!phone.trim()){

      newErrors.phone = "Phone number is required";

    }
    else if(phone.length !== 10){

      newErrors.phone = "Phone must be 10 digits";

    }



    setErrors(newErrors);


    return Object.keys(newErrors).length === 0;

  };




  const inputStyle =
  "w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition";


const sectionStyle =
"bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition duration-300";




  return (
 
  <div>

      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Build Your Resume
      </h2>

    <div className="space-y-6">



      {/* Personal Details */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">
          <User className="text-blue-600"/>
          Personal Details
        </h2>



        <input

          className={inputStyle}

          placeholder="Full Name"

          value={name}

          onChange={(e)=>setName(e.target.value)}

        />

        {
          errors.name &&
          <p className="text-red-500 text-sm mt-2">
            {errors.name}
          </p>
        }




        <input

          className={`${inputStyle} mt-4`}

          placeholder="Email Address"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

        />


        {
          errors.email &&
          <p className="text-red-500 text-sm mt-2">
            {errors.email}
          </p>
        }





        <input

          className={`${inputStyle} mt-4`}

          placeholder="Phone Number"

          value={phone}

          onChange={(e)=>setPhone(e.target.value)}

        />


        {
          errors.phone &&
          <p className="text-red-500 text-sm mt-2">
            {errors.phone}
          </p>
        }


      </div>





      {/* Photo */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">

          <Camera className="text-blue-600"/>

          Profile Photo

        </h2>




        <input

          type="file"

          accept="image/*"

          onChange={handlePhotoChange}

          className={inputStyle}

        />




        {
          photo &&

          <img

            src={photo}

            alt="preview"

            className="mt-4 w-20 h-20 rounded-full object-cover border"

          />

        }



      </div>






      {/* Education */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">

          <GraduationCap className="text-blue-600"/>

          Education

        </h2>



        <input

          className={inputStyle}

          placeholder="College Name"

          value={college}

          onChange={(e)=>setCollege(e.target.value)}

        />



        <input

          className={`${inputStyle} mt-4`}

          placeholder="Degree"

          value={degree}

          onChange={(e)=>setDegree(e.target.value)}

        />



      </div>

      {/* Skills */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">

          <Code2 className="text-blue-600"/>

          Technical Skills

        </h2>



        <input

          className={inputStyle}

          placeholder="React, JavaScript, Tailwind CSS"

          value={skills}

          onChange={(e)=>setSkills(e.target.value)}

        />


      </div>






      {/* Experience */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">

          <Briefcase className="text-blue-600"/>

          Experience

        </h2>



        <input

          className={inputStyle}

          placeholder="Company Name"

          value={company}

          onChange={(e)=>setCompany(e.target.value)}

        />



        <input

          className={`${inputStyle} mt-4`}

          placeholder="Job Role"

          value={role}

          onChange={(e)=>setRole(e.target.value)}

        />



        <input

          className={`${inputStyle} mt-4`}

          placeholder="Duration"

          value={duration}

          onChange={(e)=>setDuration(e.target.value)}

        />



      </div>






      {/* Projects */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">

          <FolderGit2 className="text-blue-600"/>

          Projects

        </h2>




        <input

          className={inputStyle}

          placeholder="Project Name"

          value={projectName}

          onChange={(e)=>setProjectName(e.target.value)}

        />



        <input

          className={`${inputStyle} mt-4`}

          placeholder="Technologies Used"

          value={technologies}

          onChange={(e)=>setTechnologies(e.target.value)}

        />



        <textarea

          rows="4"

          className={`${inputStyle} mt-4`}

          placeholder="Project Description"

          value={projectDescription}

          onChange={(e)=>setProjectDescription(e.target.value)}

        />



      </div>






      {/* Summary */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">

          <FileText className="text-blue-600"/>

          Professional Summary

        </h2>



        <textarea

          rows="5"

          className={inputStyle}

          placeholder="Write professional summary..."

          value={summary}

          onChange={(e)=>setSummary(e.target.value)}

        />


      </div>






      {/* Links */}

      <div className={sectionStyle}>


        <h2 className="flex items-center gap-2 text-xl font-bold mb-5">

          <Link className="text-blue-600"/>

          Social Links

        </h2>



        <input

          className={inputStyle}

          placeholder="GitHub URL"

          value={github}

          onChange={(e)=>setGithub(e.target.value)}

        />



        <input

          className={`${inputStyle} mt-4`}

          placeholder="LinkedIn URL"

          value={linkedin}

          onChange={(e)=>setLinkedin(e.target.value)}

        />


      </div>

</div>

    </div>

  );

}



export default ResumeForm;