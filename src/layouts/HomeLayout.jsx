import React from "react";
import { Outlet } from "react-router";
import Header from "../component/Header";
import Footer from "../component/Footer";
import Banner from "../component/Banner";
import FreeConsultationForm from "../component/FreeConsultationForm";

const HomeLayout = () => {
  return (
    <div>
      <Header></Header>
      <Outlet></Outlet>
      <FreeConsultationForm></FreeConsultationForm>
      <Footer></Footer>
    </div>
  );
};

export default HomeLayout;
