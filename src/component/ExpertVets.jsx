import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaGoogle } from "react-icons/fa";

const experts = [
  {
    id: 1,
    name: "Lloyd Wilson",
    role: "Health Coach",
    image: "https://i.ibb.co.com/XRynjvW/staff-1.jpg",
  },
  {
    id: 2,
    name: "Rachel Parker",
    role: "Life & Business Coach",
    image: "https://i.ibb.co.com/4nLJYNM5/staff-2.jpg",
  },
  {
    id: 3,
    name: "Ian Smith",
    role: "Executive Coach",
    image: "https://i.ibb.co.com/PsFD0PxP/staff-3.jpg",
  },
  {
    id: 4,
    name: "Alicia Henderson",
    role: "Health Coach",
    image: "https://i.ibb.co.com/fzw0VPQ3/staff-4.jpg",
  },
  {
    id: 5,
    name: "Fred Henderson",
    role: "Executive Coach",
    image: "https://i.ibb.co.com/KzFP6qj9/staff-5.jpg",
  },
  {
    id: 6,
    name: "Emma White",
    role: "Health Coach",
    image: "https://i.ibb.co.com/n9wCGBf/staff-6.jpg",
  },
  {
    id: 7,
    name: "Daniel Moore",
    role: "Animal Behaviorist",
    image: "https://i.ibb.co.com/9k5nNFwj/staff-7.jpg",
  },
  {
    id: 8,
    name: "Sophia Turner",
    role: "Veterinary Surgeon",
    image: "https://i.ibb.co.com/TxcYZZ26/staff-8.jpg",
  },
];

const ExpertVets = () => {
  return (
    <section className="py-16 bg-gray-50" id="experts">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Meet Our <span className="text-[#207dff]">Expert Vets</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="group bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-2xl"
            >

              <div className="relative">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <a
                    href="#"
                    className="bg-[#207dff] text-white p-3 rounded-full hover:bg-white hover:text-[#207dff] transition-all duration-300"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="#"
                    className="bg-[#207dff] text-white p-3 rounded-full hover:bg-white hover:text-[#207dff] transition-all duration-300"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href="#"
                    className="bg-[#207dff] text-white p-3 rounded-full hover:bg-white hover:text-[#207dff] transition-all duration-300"
                  >
                    <FaGoogle />
                  </a>
                  <a
                    href="#"
                    className="bg-[#207dff] text-white p-3 rounded-full hover:bg-white hover:text-[#207dff] transition-all duration-300"
                  >
                    <FaInstagram />
                  </a>
                </div>
              </div>

              <div className="bg-white group-hover:bg-[#20bf6b] transition-all duration-500 p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-white">
                  {expert.name}
                </h3>
                <p className="text-sm text-[#207dff] font-medium group-hover:text-gray-200">
                  {expert.role}
                </p>
                <p className="text-gray-500 text-sm mt-3 group-hover:text-gray-100">
                  I am an ambitious workaholic, but apart from that, pretty
                  simple person.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertVets;
