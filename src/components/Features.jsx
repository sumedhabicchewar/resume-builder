function Features() {
  return (
    <section className="py-20 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Why Choose ResumeCraft AI?
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">
            AI Summary
          </h3>
          <p className="text-gray-600">
            Generate professional resume summary instantly.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">
            Live Preview
          </h3>
          <p className="text-gray-600">
            Preview your resume while editing.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">
            PDF Download
          </h3>
          <p className="text-gray-600">
            Download your resume as PDF.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;