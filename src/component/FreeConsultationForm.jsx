import React from "react";
import vetImage from "../assets/bg_3.jpg";
import toast from "react-hot-toast";

const FreeConsultationForm = () => {
  const handleClick = (e) => {
    e.preventDefault();
    toast.success("Data submit successful!");
    e.target.reset();
  };

  return (
    <section className="flex flex-col lg:flex-row bg-white">
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src={vetImage}
          alt="Veterinarian with a dog"
          className="w-full h-full object-cover"
        />
      </div>

      <div
        className="lg:w-1/2 p-8 md:py-10 lg:py-10 text-white flex flex-col justify-center 
                   bg-gradient-to-br from-green-600 to-blue-700 shadow-2xl" // Gradient background
      >
        <div className="max-w-[630px]">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">
            Free Consultation
          </h2>

          <form onSubmit={handleClick} className="space-y-4 ">
            <div>
              <select className="w-full p-3 rounded-lg border-2 border-white/30 bg-white text-gray-700 appearance-none focus:ring-2 focus:ring-blue-300 transition duration-150">
                <option>Select services</option>
                <option>Check-up</option>
                <option>Vaccination</option>
                <option>Grooming</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="p-3 rounded-lg border-2 border-white/30 bg-white text-gray-700 focus:ring-2 focus:ring-blue-300 transition duration-150"
              />
              <input
                type="text"
                required
                placeholder="Vehicle number"
                className="p-3 rounded-lg border-2 border-white/30 bg-white text-gray-700 focus:ring-2 focus:ring-blue-300 transition duration-150"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="date"
                  required
                  placeholder="Date"
                  className="w-full p-3 rounded-lg border-2 border-white/30 bg-white text-gray-700 appearance-none focus:ring-2 focus:ring-blue-300 transition duration-150"
                />
              </div>
              <div className="relative">
                <input
                  type="time"
                  required
                  placeholder="Time"
                  className="w-full p-3 rounded-lg border-2 border-white/30 bg-white text-gray-700 appearance-none focus:ring-2 focus:ring-blue-300 transition duration-150"
                />
              </div>
            </div>

            <div>
              <textarea
                placeholder="Message"
                required
                rows="5"
                className="w-full p-3 rounded-lg border-2 border-white/30 bg-white text-gray-700 min-h-[120px] focus:ring-2 focus:ring-blue-300 transition duration-150"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-3 rounded-lg shadow-lg uppercase tracking-wider transition duration-300 transform hover:scale-[1.01]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FreeConsultationForm;
