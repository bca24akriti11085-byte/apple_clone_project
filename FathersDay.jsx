function FathersDay() {
    return (
        <section className="relative mt-3 overflow-hidden">

        {/* Image */}
        <img
          src="/apple4.jpg"
          alt="Father's Day"
          className="w-full h-[400px] sm:h-[500px] md:h-[650px] lg:h-[800px] object-cover"
        />
      
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center pt-8 sm:pt-12 md:pt-16 text-center px-4">
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            Father's Day
          </h1>
      
          <p className="mt-3 text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-2xl">
            June 21 is coming up. Find the perfect gift.
          </p>
      
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full mt-6 text-sm sm:text-base">
            Shop
          </button>
      
        </div>
      
      </section>
    );
  }
  
  export default FathersDay;