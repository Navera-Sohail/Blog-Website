"use client";
import React from "react";
import Image from "next/image";
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";
function Footer() {
  return (
    <div className="flex justify-around flex-col gap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center ">
      <Image
        src="/Vector-icon.svg"
        width={180}
        height={180}
        alt=""
        className="w-[130px] p-3 bg-black sm:w-auto"
      />
      <p className="text-white text-sm ">
        All right reserved. Copyright @blogger
      </p>
      <div className="flex gap-3">
        <FaInstagram className="text-lg  bg-white p-1 rounded-full sm:text-xl md:text-2xl hover:text-green-400 cursor-pointer transition-colors duration-200" />
        <FaLinkedinIn className="text-lg text-whitesm:text-xl md:text-2xl  bg-white p-1 rounded-full hover:text-green-400 cursor-pointer transition-colors duration-200" />
        <FaFacebookF className="text-lg  bg-white p-1 rounded-full sm:text-xl md:text-2xl  hover:text-green-400 cursor-pointer transition-colors duration-200" />
        <FaXTwitter className="text-lg sm:text-xl md:text-2xl hover:text-green-400 bg-white p-1 rounded-full cursor-pointer transition-colors duration-200" />
      </div>
    </div>
  );
}

export default Footer;
