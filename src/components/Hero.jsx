function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gray-100">
      <h1 className="text-5xl font-bold mb-4">
        Build Your Professional Resume
      </h1>

      <p className="text-gray-600 text-lg mb-8">
        Create an ATS-friendly resume in minutes.
      </p>
      
<button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
  Create Resume
</button>
    </section>
  );
}

export default Hero;