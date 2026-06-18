import React, { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50">
        {/* Mobile */}
        <div className="flex lg:hidden justify-between items-center px-4 h-12">
          <i className="fa-brands fa-apple text-xl"></i>

          <div className="flex gap-4">
            <i className="fa-solid fa-magnifying-glass"></i>
            <i className="fa-solid fa-bag-shopping"></i>

            <button onClick={() => setIsOpen(!isOpen)}>
              <i
                className={`fa-solid ${
                  isOpen ? "fa-xmark" : "fa-bars"
                }`}
              ></i>
            </button>
          </div>
        </div>

        {isOpen && (
          <ul className="lg:hidden flex flex-col gap-5 p-6 bg-white">
            <li>Store</li>
            <li>Mac</li>
            <li>iPad</li>
            <li>iPhone</li>
            <li>Watch</li>
            <li>AirPods</li>
            <li>Support</li>
          </ul>
        )}

        {/* Desktop */}
        <div className="hidden lg:flex justify-center h-12 items-center">
          <ul className="flex gap-8 text-sm">
            <li><i className="fa-brands fa-apple"></i></li>
            <li>Store</li>
            <li>Mac</li>
            <li>iPad</li>
            <li>iPhone</li>
            <li>Watch</li>
            <li>AirPods</li>
            <li>Support</li>
          </ul>
        </div>
      </nav>

      <div className="h-12"></div>
    </>
  );
}

export default Navbar;