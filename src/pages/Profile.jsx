import React, { use } from "react";
import { FaEdit, FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";
import { AuthContext } from "../provider/AuthProvider";
import { Link } from "react-router";

const Profile = () => {
  const {user} = use(AuthContext);
  const bio =
    "Passionate animal lover and certified pet care professional with 5+ years of experience in grooming, training, and pet sitting. I treat every pet like family.";

  return (
    <section className="bg-gray-50 min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10 relative">
        <Link to="/edit-profile" className="absolute top-6 right-6 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-md flex items-center space-x-2 transition cursor-pointer">
          <FaEdit />
          <span className="hidden sm:inline">Edit Profile</span>
        </Link>

        <div className="flex flex-col items-center text-center space-y-4 mb-10">
          <div className="w-28 h-28 rounded-full overflow-hidden shadow-md">
            <img
              src={user.photoURL}
              alt={user.displayName || "User"}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {user.displayName || "User"}
          </h2>

          <p className="text-gray-500 text-sm">
            Member since{" "}
            {new Date(user.metadata.creationTime).toLocaleDateString("en-BD", {
              timeZone: "Asia/Dhaka",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 text-gray-700">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
              Contact Information
            </h3>
            <p className="flex items-center space-x-2">
              <FaEnvelope className="text-green-500" />
              <span>{user.email}</span>
            </p>
            <p className="flex items-center space-x-2">
              <FaPhone className="text-green-500" />
              <span>{user.phoneNumber || "+1 (555) 987-6543"}</span>
            </p>
            <p className="flex items-center space-x-2">
              <FaMapMarkedAlt className="text-green-500" />
              <span>{user.location || "Mirsharai, Chittagong"}</span>
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
              About Me
            </h3>
            <p className="text-gray-600">{user.details || bio}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
