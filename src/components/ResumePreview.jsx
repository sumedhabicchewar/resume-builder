import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Download } from "lucide-react";


function ResumePreview({

  template,

  name,
  email,
  phone,

  photo,

  college,
  degree,

  skills,

  company,
  role,
  duration,

  projectName,
  technologies,
  projectDescription,

}) {


  const resumeRef = useRef();

const downloadPDF = async () => {
  try {
    const element = resumeRef.current;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      onclone: (clonedDoc) => {
        const allElements = clonedDoc.querySelectorAll("*");

        allElements.forEach((el) => {
          const style = window.getComputedStyle(el);

          if (style.color.includes("oklch")) {
            el.style.color = "#000000";
          }

          if (style.backgroundColor.includes("oklch")) {
            el.style.backgroundColor = "#ffffff";
          }

          if (style.borderColor.includes("oklch")) {
            el.style.borderColor = "#000000";
          }
        });
      },
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);

    pdf.save("resume.pdf");

  } catch (error) {
    console.log("PDF ERROR:", error);
  }
};
  





  if(!name && !email && !phone){

    return (

      <div className="p-6">

        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

          <h2 className="text-2xl font-bold text-gray-700">
            Start filling your details
          </h2>

          <p className="text-gray-500 mt-3">
            Your resume preview will appear here
          </p>

        </div>

      </div>

    );

  }





  return (

    <div className="p-6">


      <button

        onClick={downloadPDF}

        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl mb-5"

      >

        <Download size={18}/>

        Download PDF

      </button>







      <div

  ref={resumeRef}
className={`w-full max-w-3xl bg-white p-8 shadow-xl rounded-3xl border border-gray-200
        ${
          template === "modern"
          ? "border-t-8 border-blue-600"
          : ""
        }


        ${
          template === "classic"
          ? "font-serif"
          : ""
        }


        ${
          template === "minimal"
          ? "border-gray-200"
          : ""
        }

        `}

      >





        {/* Profile Header */}

<div className="flex items-center justify-between gap-5">

          {
            photo && (

              <img

                src={photo}

                alt="Profile"

className="w-28 h-28 rounded-full object-cover border-4 border-blue-100"
              />

            )
          }




          <div>


            {
              template === "modern" &&

              <>

                <h1 className="text-4xl font-bold text-blue-700">

                  {name}

                </h1>


                <p className="text-gray-600 mt-2">
                  {email}
                </p>


                <p className="text-gray-600">
                  {phone}
                </p>


              </>

            }






            {
              template === "classic" &&

              <>

                <h1 className="text-3xl font-bold">

                  {name}

                </h1>


                <p className="text-gray-600 mt-2">

                  {email} | {phone}

                </p>


              </>

            }






            {
              template === "minimal" &&

              <>

                <h1 className="text-3xl font-semibold">

                  {name}

                </h1>


                <p className="text-gray-600">

                  {email} • {phone}

                </p>


              </>

            }


          </div>


        </div>






        <hr className="my-6"/>






        <section>

         <h2 className="text-lg font-bold uppercase tracking-wide text-blue-700 border-b-2 border-blue-100 pb-2">
  Education
</h2>


          <p className="font-semibold mt-3">
            {degree}
          </p>


          <p className="text-gray-600">
            {college}
          </p>


        </section>







        <section className="mt-6">


          <h2 className="text-lg font-bold uppercase tracking-wide text-blue-700 border-b-2 border-blue-100 pb-2">
  Skills
</h2>



    <div className="flex flex-wrap gap-2 mt-3">

      {
         skills && skills.split(",").map((skill,index)=>(

        <span

            key={index}

               className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"

                >

                  {skill}

                </span>

              ))
            }


          </div>


        </section>







        <section className="mt-6">

<h2 className="text-lg font-bold uppercase tracking-wide text-blue-700 border-b-2 border-blue-100 pb-2">
  Experience
</h2>


          <p className="font-semibold mt-3">
            {role}
          </p>


          <p>
            {company}
          </p>


          <p className="text-gray-600">
            {duration}
          </p>


        </section>






<section className="mt-6">

  <h2 className="text-lg font-bold uppercase tracking-wide text-blue-700 border-b-2 border-blue-100 pb-2">
    Project
  </h2>


  <div className="mt-4">

    <h3 className="text-lg font-bold text-gray-800">
      {projectName}
    </h3>


    <p className="text-blue-600 font-medium mt-1">
      {technologies}
    </p>


    <p className="text-gray-700 mt-3 leading-relaxed">
      {projectDescription}
    </p>

  </div>


</section>





      </div>


    </div>

  );

}


export default ResumePreview;