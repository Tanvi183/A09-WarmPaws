import React, { use } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGithub,
  FaPhone,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";
import userImg from "../assets/user.png";

const Header = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogOut = () => {
    Swal.fire({
      title: "Are you sure you want to log out?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        logOut()
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "Logged Out!",
              text: "You have been successfully logged out.",
              showConfirmButton: false,
              timer: 1500, // auto-close after 1.5 seconds
            });
          })
          .catch((error) => {
            console.error("Logout Error:", error);
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Something went wrong during logout. Please try again.",
            });
          });
      }
    });
  };

  const links = [
    { path: "/", label: "HOME" },
    { path: "/services", label: "SERVICES" },
    { path: "/profile", label: "PROFILE" },
  ];

  return (
    <header>
      <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white text-sm py-3 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-5 md:space-y-0">
            <div className="flex space-x-4">
              <span className="flex items-center gap-1">
                <FaPhone className="rotate-110"></FaPhone>
                <a href="tel:+01234567" className="text-white">
                  +012 345 567
                </a>
              </span>
              <span className="flex items-center gap-1 justify-center">
                <MdEmail className="text-[17px]" />
                <p className="text-white">
                  {user ? user.email : "youremail@email.com"}
                </p>
              </span>
            </div>
            <div className="flex space-x-6">
              <a href="https://www.facebook.com/" className="text-white">
                <FaFacebookF />
              </a>
              <a href="https://x.com/" className="text-white">
                <FaTwitter />
              </a>
              <a href="https://www.instagram.com/" className="text-white">
                <FaInstagram />
              </a>
              <a href="https://github.com/Tanvi183" className="text-white">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-base-100 shadow-md w-full py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center w-full px-4 lg:px-0">
          {/* Mobile Menu */}
          <div className="md:hidden dropdown dropdown-start">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-8 6h8"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box shadow mt-3 w-52 p-2"
            >
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/services">Services</NavLink>
              </li>
              <li>
                <NavLink to="/profile">My Profile</NavLink>
              </li>
            </ul>
          </div>

          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <NavLink
              to="/"
              className="text-xl md:text-2xl font-bold 
                bg-gradient-to-r from-blue-500 to-green-500 
                bg-clip-text text-transparent cursor-pointer"
            >
              Warm Paws
            </NavLink>
          </div>

          {/* Menu Links */}
          <ul className="hidden md:flex space-x-8 font-semibold text-sm tracking-wide">
            {links.map((link) => (
              <li key={link.path} className="relative group">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `relative pb-8 transition-colors duration-200 ${
                      isActive
                        ? "text-green-500 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-500"
                        : "text-black hover:text-green-500 hover:after:absolute hover:after:left-0 hover:after:bottom-0 hover:after:w-full hover:after:h-[2px] hover:after:bg-green-500"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Login & Logout Button */}
          <div className="flex">
            {user ? (
              <div className="flex gap-2">
                <img
                  src={user.photoURL ? user.photoURL : userImg}
                  alt="User image"
                  title={user.displayName || "User"} // 👈 shows on hover
                  className="w-10 h-10 rounded-full object-cover border border-green-500 cursor-pointer"
                />
                <button
                  onClick={handleLogOut}
                  className="px-4 py-2 font-medium border border-green-500 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/auth/login"
                className="px-4 py-2 font-medium border border-green-500 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition cursor-pointer"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
