import React from "react";
import aboutImg from "../assets/about-1.jpg";
import CountUp from "react-countup";
import { FaStethoscope } from "react-icons/fa";
import { RiCustomerService2Fill } from "react-icons/ri";
import { PiPhoneCallBold } from "react-icons/pi";
import { FaUserDoctor } from "react-icons/fa6";

const AboutUs = () => {
  const FeatureItem = ({ icon, title, description }) => (
    <div className="flex flex-col sm:flex-row text-center sm:text-left items-center sm:items-start space-y-4 sm:space-x-4">
      <div className="flex-shrink-0 w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-white text-2xl shadow-lg">
        {icon}
      </div>
      <div>
        <h4 className="text-xl font-bold text-gray-800 mb-1">{title}</h4>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );

  const StatItem = ({ value, label }) => (
    <div>
      <p className="text-4xl md:text-5xl font-extrabold mb-1">
        <CountUp
          end={parseInt(value.replace(/,/g, ""))}
          duration={2.5}
          separator=","
        />
      </p>
      <p className="text-base md:text-lg font-medium tracking-wide">{label}</p>
    </div>
  );

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:space-x-12">
          <div className="w-full lg:w-2/5 mb-10 lg:mb-0 flex justify-center">
            <img
              src={aboutImg}
              alt="about us image"
              className="max-w-xs md:max-w-sm lg:max-w-xs"
            />
          </div>

          <div className="w-full lg:w-3/5 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-10">
              Why Choose Us?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:space-y-8">
              <FeatureItem
                icon={<FaStethoscope/>}
                title="Care Advices"
                description="Far far away, behind the word mountains, far from the countries."
              />
              <FeatureItem
                icon={<RiCustomerService2Fill />}
                title="Customer Supports"
                description="Far far away, behind the word mountains, far from the countries."
              />
              <FeatureItem
                icon={<PiPhoneCallBold />}
                title="Emergency Services"
                description="Far far away, behind the word mountains, far from the countries."
              />
              <FeatureItem
                icon={<FaUserDoctor />}
                title="Veterinary Help"
                description="Far far away, behind the word mountains, far from the countries."
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-500 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-white text-center">
            <StatItem value="50" label="Customer" />
            <StatItem value="8,500" label="Professionals" />
            <StatItem value="20" label="Products" />
            <StatItem value="50" label="Pets Hosted" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
