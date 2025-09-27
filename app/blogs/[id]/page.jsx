"use client";
import React, { useEffect, useState } from "react";
// import blogData from "../../../../assets/assets";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";
import Footer from "@/app/components/Footer";

function Page({ params }) {
  const unwrappedParams = React.use(params);
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await axios.get("/api/blog", {
          params: { id: unwrappedParams.id },
        });
        setData(response.data);
      } catch (err) {
        console.error("Error fetching blog:", err);
      }
    };
    fetchBlogData();
  }, [unwrappedParams.id]);

  // const { id } = React.use(params);
  // const data = blogData.find((b) => b.id === Number(id));
  if (!data) return <></>;
  return (
    <>
      <div className="bg-gray-200 py-5 px-5 md:px-12 lg:px28 ">
        <div className="flex justify-between items-center ">
          <Link href="/">
            <Image
              src="/Vector-icon.svg"
              width={180}
              height={180}
              alt=""
              className="w-[130px] p-3 bg-black sm:w-auto"
            />
          </Link>
          <button className="flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000] ">
            Get started &rarr;
          </button>
        </div>
        <div className="text-center my-24">
          <h1 className="text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto ">
            {data.title}
          </h1>
          <Image
            src={data.authorImage}
            width={60}
            height={60}
            alt=""
            className="mx-auto mt-6 border border-white rounded-full  "
            unoptimized
          />
          <p className="mt-1 pb-2 text-lg max-w-[740px] mx-auto">
            {data.author}
          </p>
        </div>
      </div>
      <div className="mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10 ">
        <Image
          className="border-4 border-white"
          src={data.image}
          width={1280}
          height={720}
          alt=""
        />
        <p className="text-black">{data.description}</p>

        <div
          className="blog-content "
          dangerouslySetInnerHTML={{ __html: data.description }}
        ></div>
        <div className="my-24">
          <p className="text-black font-semibold my-4">
            Share this artical on social media
          </p>
          <div className="flex gap-3">
            <FaInstagram className="text-lg  bg-white p-1 rounded-full sm:text-xl md:text-2xl hover:text-green-400 cursor-pointer transition-colors duration-200" />
            <FaLinkedinIn className="text-lg text-whitesm:text-xl md:text-2xl  bg-white p-1 rounded-full hover:text-green-400 cursor-pointer transition-colors duration-200" />
            <FaFacebookF className="text-lg  bg-white p-1 rounded-full sm:text-xl md:text-2xl  hover:text-green-400 cursor-pointer transition-colors duration-200" />
            <FaXTwitter className="text-lg sm:text-xl md:text-2xl hover:text-green-400 bg-white p-1 rounded-full cursor-pointer transition-colors duration-200" />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Page;
