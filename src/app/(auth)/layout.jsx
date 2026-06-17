import React from "react";
import { montserrat } from "../layout";
import Navbar from "@/components/shared/Navbar";

const AuthLayout = ({ children }) => {
  return (
    <div className={`${montserrat.className}`}>
      <Navbar></Navbar>
      {children}
    </div>
  );
};

export default AuthLayout;
