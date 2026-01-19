import React, { useState } from "react";
import { FaPlay } from "react-icons/fa";
import { IoAddOutline, IoRemoveOutline } from "react-icons/io5";

const WinterCareTips = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // JSON Data
  const faqs = [
    {
      id: 1,
      question: "How to Keep Your Pet Warm Indoors?",
      tips: [
        "Provide a cozy bed away from cold drafts.",
        "Use pet-safe heating pads or blankets.",
        "Keep their sleeping area elevated off the cold floor.",
        "Ensure they have constant access to clean, warm water.",
        "Avoid sudden temperature changes in rooms.",
      ],
    },
    {
      id: 2,
      question: "How to Protect Paws During Winter Walks?",
      tips: [
        "Use pet booties or paw balm before walks.",
        "Avoid icy or salted sidewalks.",
        "Dry paws immediately after coming home.",
      ],
    },
    {
      id: 3,
      question: "What Foods Help During Winter?",
      tips: [
        "Increase calorie intake slightly for outdoor pets.",
        "Provide warm, fresh meals instead of cold food.",
        "Always keep fresh water available (not frozen).",
      ],
    },
    {
      id: 4,
      question: "How to Prevent Dry Skin in Cold Weather?",
      tips: [
        "Brush your pet’s coat regularly.",
        "Use a humidifier to add moisture to the air.",
        "Avoid over-bathing; use moisturizing shampoos.",
      ],
    },
  ];

  return (
    <section className="bg-gray-50 py-15 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Winter Care Tips for Pets
          </h2>
          <p className="text-gray-500 mb-8 max-w-md">
            Keep your furry friends safe, cozy, and happy during the chilly
            months with these simple and effective winter care tips.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={faq.id}>
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className={`w-full flex justify-between items-center text-left px-6 py-4 rounded-full font-semibold transition-all ${
                    activeIndex === index
                      ? "bg-green-500 text-white"
                      : "bg-white text-gray-800 hover:bg-green-100"
                  }`}
                >
                  {faq.question}
                  {activeIndex === index ? (
                    <IoRemoveOutline className="text-2xl" />
                  ) : (
                    <IoAddOutline className="text-2xl" />
                  )}
                </button>

                {activeIndex === index && (
                  <div className="bg-white shadow-md rounded-2xl p-6 mt-3 animate-fadeIn">
                    <ol className="list-decimal pl-5 text-sm text-gray-600 space-y-2">
                      {faq.tips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 items-center">
          <div className="relative col-span-2">
            <div className="col-span-2 relative">
              <img
                src="https://i.ibb.co.com/Wp3X6RH3/about.jpg"
                alt="Pet winter"
                className="rounded-xl shadow-lg w-full object-cover"
              />

              <button
                onClick={() => setIsOpen(true)}
                className="absolute inset-0 flex items-center justify-center group"
              >
                <span className="relative bg-white text-green-500 p-6 rounded-full shadow-lg transition transform group-hover:scale-110">
                  <FaPlay className="text-2xl animate-pulse" />
                  <span className="absolute inset-0 rounded-full border-1 border-green-400 opacity-70 animate-[ping_2s_ease-in-out_infinite]"></span>
                </span>
              </button>
            </div>

            {isOpen && (
              <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0"
                  onClick={() => setIsOpen(false)}
                ></div>

                <div className="relative z-10 w-[90%] md:w-[70%] lg:w-[60%] aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/LkUY4UCC0Xg?si=sLGajSLyOMqVXckq"
                    title="Pet Winter Care Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-2 shadow-lg hover:bg-green-600 transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}
          </div>

          <img
            src="https://i.ibb.co.com/SCbcFdw/about-2.jpg"
            alt="Pet"
            className="rounded-xl shadow-lg w-full object-cover"
          />
          <img
            src="https://i.ibb.co.com/B2dCBGdM/about-3.jpg"
            alt="Pet"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default WinterCareTips;
