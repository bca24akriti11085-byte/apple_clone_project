function College() {
  return (
    <section className="text-center mt-3">
      <h2 className="text-lg md:text-2xl font-semibold">
        Apple for College
      </h2>

      <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-2">
        Major in any field.
      </h1>

      <button className="bg-blue-600 text-white px-6 py-3 rounded-full mt-5">
        Learn More
      </button>

      <div className="mt-8">
        <img
          src="apple3.jpg"
          alt="Apple for College"
          className="w-full object-cover"
        />
      </div>
    </section>
  );
}

export default College;