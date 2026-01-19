import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Services from "../pages/Services";
import Login from "../pages/Login";
import Registation from "../pages/Registation";
import Profile from "../pages/Profile";
import AuthLayout from "../layouts/AuthLayout";
import ErrorPage from "../pages/ErrorPage";
import PrivateRoute from "../provider/PrivateRoute";
import ServiceDetails from "../pages/ServiceDetails";
import Loading from "../pages/Loading";
import EditProfile from "../pages/EditProfile";
import ForgetPassword from "../pages/ForgetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path: "",
        element: <Home></Home>,
      },
      {
        path: "/services",
        element: <Services></Services>,
        loader: () => fetch("/services.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
          path: "/services/:id",
          element : <PrivateRoute>
            <ServiceDetails></ServiceDetails>
          </PrivateRoute>,
      },
      {
        path: "/profile",
        element: <PrivateRoute>
          <Profile></Profile>
        </PrivateRoute>,
      },
      {
        path: "/edit-profile",
        element: <PrivateRoute>
          <EditProfile></EditProfile>
        </PrivateRoute>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Registation></Registation>,
      },
      {
        path: "/auth/forget-password",
        element: <ForgetPassword></ForgetPassword>,
      },
    ],
  },

  {
    path: "/*",
    Component: ErrorPage,
  },
]);

export default router;
