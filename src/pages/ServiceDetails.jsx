import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { MdStar } from "react-icons/md";
import toast from "react-hot-toast";

const ServiceDetails = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);

  // Model
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    toast.success("You Booked Successfully Your Appointment");
    setIsOpen(false);
  };

  useEffect(() => {
    fetch("/services.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.serviceId === parseInt(id));
        setService(found);
      });
  }, [id]);

  if (!service) {
    return (
      <div className="text-center py-32 text-[#207dff] font-semibold text-xl">
        Loading service details...
      </div>
    );
  }

  return (
    <div className="text-gray-800">
      <section className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src={service.image}
            alt={service.serviceName}
            className="rounded-2xl shadow-xl w-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-semibold text-[#207dff] mb-4">
            {service.serviceName}
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            {service.description}
          </p>

          <div className="space-y-2 mb-6">
            <p>
              <span className="font-semibold text-gray-700">Provider:</span>{" "}
              {service.providerName}
            </p>
            <p>
              <span className="font-semibold text-gray-700">Email:</span>{" "}
              {service.providerEmail}
            </p>
            <p>
              <span className="font-semibold text-gray-700">Category:</span>{" "}
              {service.category}
            </p>
            <p className="flex items-center gap-1">
              <span className="font-semibold text-gray-700">Rating :</span>{" "}
              <MdStar className="text-yellow-500 text-xl" /> {service.rating}
            </p>
            <p>
              <span className="font-semibold text-gray-700">
                Slots Available:
              </span>{" "}
              {service.slotsAvailable}
            </p>
          </div>

          <div className="flex items-center justify-between mt-8">
            <p className="text-2xl font-bold text-[#207dff]">
              ${service.price}
            </p>

            <button
              onClick={() => setIsOpen(true)}
              className="bg-[#207dff] hover:bg-[#186ad6] text-white font-semibold px-8 py-3 rounded-full shadow-lg transition"
            >
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/*  Model */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-96 relative animate-fadeIn">
            <h3 className="text-2xl font-semibold text-[#207dff] mb-6 text-center">
              Book Service
            </h3>

            <form onSubmit={handleClick} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#207dff]"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#207dff]"
              />
              <button
                type="submit"
                className="w-full bg-[#207dff] hover:bg-[#186ad6] text-white font-semibold py-2 rounded-lg transition"
              >
                Book Now
              </button>
            </form>

            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-xl"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceDetails;
