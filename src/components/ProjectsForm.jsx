function ProjectsForm() {
  return (
    <div className="bg-white p-6 rounded-xl shadow mt-8">
      <h2 className="text-2xl font-bold mb-6">
        Projects
      </h2>

      <input
        type="text"
        placeholder="Project Name"
        className="w-full border p-3 rounded-lg mb-4"
      />

      <input
        type="text"
        placeholder="Technologies Used"
        className="w-full border p-3 rounded-lg mb-4"
      />

      <textarea
        placeholder="Project Description"
        rows="4"
        className="w-full border p-3 rounded-lg mb-4"
      ></textarea>

      <button
        className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
      >
        Add Project
      </button>
    </div>
  );
}

export default ProjectsForm;