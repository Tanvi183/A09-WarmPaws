import React, { useEffect, useState } from "react";
import ServiceCard from "./ServiceCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Banner = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("/services.json")
      .then((res) => res.json())
      .then((data) => {
        setServices(data.slice(0, 3));
      })
      .catch((err) => console.error(err));
  }, []);

  const slides = [
    "https://i.ibb.co.com/0VKn78Wr/bg-1.jpg",
    "https://i.ibb.co.com/DHS6V7PV/gallery-2.jpg",
    "https://i.ibb.co.com/8DTVvfjt/pricing-3.jpg",
  ];

  return (
    <div>
      <section className="relative text-center overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination, Navigation]}
          effect="fade"
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={false}
          className="h-[80vh] md:h-[90vh] lg:h-screen"
        >
          {slides.map((image, index) => (
            <SwiperSlide key={index}>
              <div
                className="relative h-full flex items-center justify-center"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black opacity-40"></div>

                {/* Content */}
                <div className="relative z-10 max-w-4xl mx-auto px-4">
                  <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-lg">
                    Highest Quality Care For Pets You'll Love
                  </h1>
                  <button className="bg-transparent border border-gray-50 text-white font-semibold rounded-sm text-lg transition duration-400 ease-in-out shadow-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-green-500 hover:border-transparent py-3 px-8 my-6 cursor-pointer">
                    LEARN MORE
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8 -mt-24 md:-mt-35 relative z-20 gap-y-30">
          {services.map((service) => (
            <ServiceCard
              key={service.serviceId}
              service={service}
            ></ServiceCard>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Banner;
