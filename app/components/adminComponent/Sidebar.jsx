import React from "react";
import Image from "next/image";
import { FaEnvelope } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { MdChecklist } from "react-icons/md";
import Link from "next/link";
export default function Sidebar() {
  return (
    <div className="flex flex-col bg-slate-100">
      <div className="px-2 sm:pl-14 py-3 border border-black">
        <Link href="/">
          <Image
            src="/Vector-icon.svg"
            width={180}
            height={180}
            alt=""
            className="w-[130px] p-3 bg-black sm:w-auto"
          />
        </Link>
      </div>
      <div className="w-28 sm:w-80 h-[100vh] relative py-12 flex flex-col gap-4 border border-black ">
        <Link
          href="/admin/addProduct"
          className="flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]"
        >
          <FaPlus />

          <p>add blogs</p>
        </Link>
        <Link href="/admin/blogList">
          <div className="flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]">
            <MdChecklist />

            <p>blog lists</p>
          </div>
        </Link>
        <Link
          href="/admin/subscription"
          className="flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]"
        >
          <FaEnvelope />
          <p>subscriptions</p>
        </Link>
      </div>
    </div>
  );
}
