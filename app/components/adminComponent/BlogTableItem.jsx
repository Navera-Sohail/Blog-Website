import React from "react";
import Image from "next/image";
import blogData from "../../../../assets/assets";

export default function BlogTableItem({
  authorImage,
  title,
  author,
  date,
  deleteBlog,
  mongoId,
}) {
  const assets = blogData;
  const BlogDate = new Date(date);
  console.log("hellloooooooooooooo", assets);
  return (
    <tr className="bg-white border-b">
      <th
        scope="row"
        className="items-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
      >
        <Image
          src={authorImage ? authorImage : assets.authorImage}
          alt="author image"
          width={40}
          height={40}
          unoptimized
        />
        <p>{author ? author : "No author"}</p>
      </th>
      <td className="px-6 py-4">{}</td>
      <td>{title ? title : "no title"}</td>
      <td className="px-6 py-4">{BlogDate.toDateString()}</td>
      <td
        onClick={() => deleteBlog(mongoId)}
        className="px-6 py-4 cursor-pointer"
      >
        X
      </td>
    </tr>
  );
}
