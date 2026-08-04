import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function DownloadButton({ resumeRef }) {

  const downloadPDF = async () => {
    const element = resumeRef.current;

    const canvas = await html2canvas(element);

    const imageData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = 210;

    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(
      imageData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save("Resume.pdf");
  };


  return (
    <button
      onClick={downloadPDF}
      className="
      bg-blue-600 
      text-white 
      px-6 
      py-3 
      rounded-lg 
      hover:bg-blue-700
      "
    >
      Download PDF
    </button>
  );
}

export default DownloadButton;