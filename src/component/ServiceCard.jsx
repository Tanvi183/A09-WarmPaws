import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { MdStar } from "react-icons/md";
import { Link } from "react-router";

const ServiceCard = ({ service }) => {
  // console.log(service);

  const { serviceId, serviceName, description, image, rating, price } = service;

  return (
    <div className="relative bg-white shadow-md rounded-lg text-center p-8 hover:shadow-lg transition duration-300 flex flex-col justify-between h-full space-y-5">
      <div className="absolute -top-15 left-1/2 transform -translate-x-1/2 bg-gray-100 w-30 h-30 rounded-full flex items-center justify-center overflow-hidden shadow-sm">
        <img
          src={image}
          alt={serviceName}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-15 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{serviceName}</h3>
          <div className="flex items-center justify-center gap-5 py-6">
            <div className="flex items-center gap-1 text-yellow-500">
              <MdStar className="text-3xl" />
              <span className="text-2xl text-green-500 font-medium">
                {rating}
              </span>
            </div>
            <div className="flex items-center gap-0.5">
              <span className="text-2xl text-blue-500 font-bold">$</span>
              <span className="text-2xl font-semibold text-blue-500">
                {price}
              </span>
            </div>
          </div>
          <p className="text-gray-500 mb-4 line-clamp-3">{description}</p>
        </div>
      </div>

      <Link
        to={`/services/${serviceId}`}
        className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-green-500 hover:bg-green-600 text-white w-15 h-15 rounded-full flex items-center justify-center transition"
      >
        <FaArrowRight className="text-xl" />
      </Link>
    </div>
  );
};

export default ServiceCard;
