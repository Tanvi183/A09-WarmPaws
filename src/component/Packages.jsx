import React from "react";
import { IoIosCheckmark } from "react-icons/io";

const Packages = () => {
  const packages = [
    {
      id: 1,
      title: "PERSONAL",
      price: 49,
      image: "https://i.ibb.co.com/xK0LMzNK/pricing-1.jpg",
      features: ["5 Dog Walk", "3 Vet Visit", "3 Pet Spa", "Free Supports"],
    },
    {
      id: 2,
      title: "BUSINESS",
      price: 79,
      image: "https://i.ibb.co.com/93r7kRBt/pricing-2.jpg",
      features: ["5 Dog Walk", "3 Vet Visit", "3 Pet Spa", "Free Supports"],
    },
    {
      id: 3,
      title: "ULTIMATE",
      price: 109,
      image: "https://i.ibb.co.com/5Wh0qsPS/pricing-3.jpg",
      features: ["5 Dog Walk", "3 Vet Visit", "3 Pet Spa", "Free Supports"],
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Affordable Packages
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid gap-8 grid-cols-1 md:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
            <img
              src={pkg.image}
              alt={pkg.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-8 flex flex-col items-center justify-center">
              <h3 className="text-green-600 font-semibold mb-2 text-lg tracking-wide">
                {pkg.title}
              </h3>

              <div className="text-gray-800 mb-4">
                <span className="text-4xl font-extrabold">${pkg.price}</span>
                <span className="text-gray-500 text-sm"> /mo</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-start text-gray-700"
                  >
                    <IoIosCheckmark className="text-[#207dff] text-3xl" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-8/12 mx-auto bg-[#00bd56] py-3 font-semibold text-white rounded-md transition duration-300 ease-in-out hover:opacity-90 shadow-md cursor-pointer">
                GET STARTED
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Packages;
