import { FaApple } from "react-icons/fa";

function Product() {
  const products = [
    {
      name: "MacBook Air",
      desc: "Titanium. So strong. So light.",
      img: "macbookair.jpg",
      bg: "bg-[#f5f5f7]",
      btn1: "Learn more",
      btn2: "Buy",
    },
    {
      name: "iPad Pro",
      desc: "Thin. Light. Powerful.",
      img: "ipadair.jpg",
      bg: "bg-[#dff3fb]",
      btn1: "Learn more",
      btn2: "Buy",
    },
    {
      name: "MacBook Pro",
      desc: "Supercharged for pros.",
      img: "macbookair pro.jpg",
      bg: "bg-black",
      btn1: "Learn more",
      btn2: "Buy",
    },
    {
      name: "Apple Watch",
      desc: "Smarter. Brighter. Powerful.",
      img: "watch series11.jpg",
      bg: "bg-[#f5f5f7]",
      btn1: "Learn more",
      btn2: "Buy",
    },
    {
      name: " Trade In",
      desc: "Get up to $195-$695 in credit when you trade in iPhone 13 or higher.",
      img: "iphone13.jpg",
      bg: "bg-[#f5f5f7]",
      btn1: "Get your estimate",
      btn2: "",
    },
    {
      name: " Card",
      desc: "Get up to 3% Daily Cash back with every purchase.",
      img: "apple5.jpg",
      bg: "bg-[#f5f5f7]",
      btn1: "Learn more",
      btn2: "Apply Now",
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
      {products.map((item, index) => (
        <div
          key={index}
          className={`w-full min-h-[500px] md:min-h-[700px] ${item.bg} overflow-hidden flex flex-col`}
        >
          {/* Text */}
          <div className="text-center pt-8 px-4">
            <h2
              className={`text-2xl md:text-3xl font-bold flex justify-center items-center gap-2 ${
                item.bg === "bg-black" ? "text-white" : "text-black"
              }`}
            >
              {(item.name === " Trade In" ||
                item.name === " Card") && (
                <FaApple className="text-3xl" />
              )}

              {item.name.replace(" ", "")}
            </h2>

            <p
              className={`text-base md:text-lg mt-2 ${
                item.bg === "bg-black"
                  ? "text-white"
                  : "text-gray-700"
              }`}
            >
              {item.desc}
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700">
                {item.btn1}
              </button>

              {item.btn2 && (
                <button className="border border-blue-600 text-blue-600 px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white">
                  {item.btn2}
                </button>
              )}
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 flex items-end justify-center">
            <img
              src={item.img}
              alt={item.name}
              className="w-[90%] h-[250px] md:h-[450px] object-contain"
            />
          </div>
        </div>
      ))}
    </section>
  );
}

export default Product;