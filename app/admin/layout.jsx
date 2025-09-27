import React from "react";
import Image from "next/image";
import blogData from "../../../assets/assets";
import Sidebar from "../components/adminComponent/Sidebar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function layout({ children }) {
  return (
    <>
      <div className="flex">
        <ToastContainer theme="dark" />
        <Sidebar />
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between w-full py-3">
            <h3
              className="
            font-medium"
            >
              Admin Panel
            </h3>
            <Image src="/expertJHON.png" width={40} height={40} alt="" />
          </div>

          {children}
        </div>
      </div>
    </>
  );
}
