function Hero() {
  return (
    <section className="text-center pt-16 overflow-hidden">
      
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
        iPhone
      </h1>

      {/* Description */}
      <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl mt-2 px-4">
        Meet the latest iPhone lineup.
      </p>

      {/* Buttons */}
      <div className="mt-5 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full">
          Learn more
        </button>

        <button className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-full">
          Shop iPhone
        </button>
      </div>

      {/* Image */}
      <div className="mt-8">
        <img
          src="apple1.jpg"
          alt="iphone"
          className="w-full max-h-[800px] object-cover"
        />
      </div>

    </section>
  );
}

export default Hero;  