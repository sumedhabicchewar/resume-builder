function TemplateSelector({
  template,
  setTemplate
}) {

  const templates = [
    {
      id: "modern",
      name: "Modern",
      description: "Creative & developer style"
    },
    {
      id: "classic",
      name: "Classic",
      description: "Professional corporate style"
    },
    {
      id: "minimal",
      name: "Minimal",
      description: "Clean ATS friendly style"
    }
  ];


  return (

    <div className="bg-white p-6 rounded-2xl shadow-lg border">

      <h2 className="text-xl font-bold mb-5 text-gray-800">
        Choose Resume Template
      </h2>


      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {
          templates.map((item) => (

            <button

              key={item.id}

              onClick={() => setTemplate(item.id)}

              className={`
                text-left p-4 rounded-xl border-2 transition duration-300

                ${
                  template === item.id
                  ?
                  "border-blue-600 bg-blue-50 shadow-md"
                  :
                  "border-gray-200 bg-gray-50 hover:border-blue-300 hover:shadow"
                }

              `}

            >

              <h3 className="font-bold text-lg">
                {item.name}
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                {item.description}
              </p>

            </button>

          ))
        }

      </div>


    </div>

  );

}


export default TemplateSelector;