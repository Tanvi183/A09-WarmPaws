import React, { Suspense } from "react";
import { useLoaderData } from "react-router";
import ServiceCard from "../component/ServiceCard";

const Services = () => {
  const servicesData = useLoaderData();
  // console.log(servicesData);

  return (
    <>
      <section className="relative h-[50vh] bg-gradient-to-r from-blue-200 via-blue-300 to-green-300 py-25 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://i.ibb.co.com/1GgP5vCZ/bg-2.jpg"
            alt="Dogs banner"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-transparent to-green-900/20"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-left text-white">
          <div className="max-w-2xl">
            <p className="text-sm text-gray-200 mb-2">
              Home <span className="mx-1">›</span> Services
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Services
            </h1>
          </div>
        </div>
      </section>
      
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold uppercase text-center text-gray-900 mb-28">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-10 md:gap-x-5 lg:gap-x-10 gap-y-30 items-stretch">
            {servicesData.map((service) => (
              <Suspense
                key={service.serviceId}
                fallback={
                  <span className="loading loading-ring loading-xl"></span>
                }
              >
                <ServiceCard service={service} />
              </Suspense>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
