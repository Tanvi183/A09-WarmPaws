import React, { use, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const Login = () => {
  const [show, setShow] = useState(false);
  const { signIn, setUser, auth } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  // console.log(location);
  const [email, setEmail] = useState("");

  // Google provider
  const googleProvider = new GoogleAuthProvider();

  // Email Password Login
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log({ email, password });
    signIn(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(user);
        setUser(user);
        toast.success(`Welcome, ${user.displayName || "User"}!`);
        navigate(`${location.state ? location.state : "/profile"}`);
      })
      .catch((error) => handleAuthError(error));
  };

  // Google login handler
  const handleGoogleLogin = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        const user = result.user;
        setUser(user);
        toast.success(`Welcome, ${user.displayName || "User"}!`);
        navigate(`${location.state ? location.state : "/profile"}`);
      })
      .catch((error) => handleAuthError(error));
  };

  // Common Error
  const handleAuthError = (error) => {
    if (error.code === "auth/invalid-email") {
      toast.error("Invalid email format. Please check your email.");
    } else if (error.code === "auth/user-not-found") {
      toast.error("No account found with this email. Please sign up first.");
    } else if (error.code === "auth/wrong-password") {
      toast.error("Incorrect password. Please try again.");
    } else if (error.code === "auth/user-disabled") {
      toast.error("This account has been disabled. Contact support.");
    } else if (error.code === "auth/too-many-requests") {
      toast.error("Too many failed attempts. Try again later, Bhai 😅");
    } else if (error.code === "auth/network-request-failed") {
      toast.error("Network error. Please check your internet connection.");
    } else if (error.code === "auth/invalid-credential") {
      toast.error("Invalid credentials. Please check your email and password.");
    } else {
      toast.error(
        error.message || "An unexpected error occurred. Please try again."
      );
    }
  };

  const handleForgotPassword = () => {
    navigate("/auth/forget-password", { state: { email } });
  };

  return (
    <div className="flex justify-center py-20 items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Login your account
        </h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            {/* email  */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {/* passowrd  */}
            <div className="relative">
              <label className="label">Password</label>
              <input
                name="password"
                type={show ? "text" : "password"}
                className="input"
                placeholder="Password"
                required
              />
              <span
                onClick={() => setShow(!show)}
                className="absolute right-[28px] top-[32px] cursor-pointer z-50"
              >
                {show ? <FaEye /> : <IoEyeOff />}
              </span>
            </div>

            <div>
              <button
                type="button"
                onClick={ handleForgotPassword }
                className="link link-hover text-blue-500"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="btn text-white bg-gradient-to-r from-blue-500 to-green-500 mt-4"
            >
              Login
            </button>
            {/* Google login button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="btn flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-100 mt-2"
            >
              <FaGoogle className="text-xl" />
              <span className="font-medium">Continue with Google</span>
            </button>
            <p className="font-semibold text-center pt-5">
              Dont’t Have An Account ?{" "}
              <Link className="text-blue-500" to="/auth/register">
                Register
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
