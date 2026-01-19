import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { NavLink } from "react-router";

const Footer = () => {
  const links = [
    { path: "/", label: "HOME" },
    { path: "/services", label: "SERVICES" },
    { path: "/profile", label: "PROFILE" },
  ];

  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
        {/* Logo & Description */}
        <div>
          <h2 className="text-3xl font-bold text-green-500">WarmPaws</h2>
          <p className="mt-4 text-sm">
            A small river named Duden flows by their place and supplies it with
            the necessary regelialia.
          </p>
          <div className="flex space-x-4 mt-4">
            <a
              href="https://x.com/"
              target="_blank"
              className="text-white hover:text-green-500"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              className="text-white hover:text-green-500"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              className="text-white hover:text-green-500"
            >
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Privacy Policy */}
        <div>
          <h3 className="text-xl font-semibold text-green-500">
            Privacy Policy
          </h3>
          <p className="mt-4 text-sm text-gray-300 leading-relaxed">
            At <span className="text-green-400 font-semibold">WarmPaws</span>,
            your privacy is our priority. We collect only the necessary
            information to improve our services and ensure a safe, personalized
            experience for every user.
          </p>
          <p className="mt-3 text-sm text-gray-400">
            Read our full{" "}
            <a
              href="#"
              className="text-green-500 hover:underline"
            >
              Privacy Policy
            </a>{" "}
            for more details.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold text-green-500">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.path} className="relative group">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `relative pb-8 transition-colors duration-200 ${
                      isActive
                        ? "text-green-500 font-semibold"
                        : "hover:text-green-500"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-xl font-semibold text-green-500">
            Have a Questions?
          </h3>
          <p className="mt-4 text-sm">
            Osmanpur, Jorarganj, Mirsharai, Chittagong, Bangladesh
          </p>
          <p className="mt-2 text-sm">+880 1837 889646</p>
          <p className="mt-2 text-sm">mneshat7@gmail.com</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 pt-6 mt-6 text-center text-xs text-gray-400">
        <p>
          Copyright ©2025 All rights reserved | This template is made with ❤️ by
          Tanvi183
        </p>
      </div>
    </footer>
  );
};

export default Footer;
