import { ConnectDB } from "../../../../lib/config/db";

const { NextResponse } = require("next/server");

import { writeFile } from "fs/promises";
import BlogModel from "../../../../lib/config/models/BlogModels";
const fs = require("fs");
const LoadDB = async () => {
  await ConnectDB();
};
LoadDB();

export async function GET(request) {
  await ConnectDB();
  try {
    const blogId = request.nextUrl.searchParams.get("id");
    // }
    if (blogId && blogId !== "undefined") {
      const blog = await BlogModel.findById(blogId);
      if (!blog) {
        return NextResponse.json({ error: "Blog not found" }, { status: 404 });
      }
      return NextResponse.json(blog);
    } else {
      const blogs = await BlogModel.find({});
      return NextResponse.json({ blogs });
    }
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await ConnectDB();
    const formData = await request.formData();

    const image = formData.get("image");
    if (!image || typeof image.arrayBuffer !== "function") {
      return NextResponse.json({ success: false, msg: "no image upload" });
    }
    const timestamp = Date.now();

    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);
    const path = `./public/${timestamp}_${image.name}`;
    await writeFile(path, buffer);
    const imgUrl = `/${timestamp}_${image.name}`;

    const blogData = {
      title: `${formData.get("title")}`,
      description: `${formData.get("description")}`,
      category: `${formData.get("category")}`,
      author: `${formData.get("author")}`,
      image: `${imgUrl}`,
      authorImage: `${formData.get("authorImage")}`,
    };
    await BlogModel.create(blogData);
    console.log("blog saved");

    return NextResponse.json({ success: true, msg: "blog added!", imgUrl });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, msg: "Something went wrong", error: err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const id = await request.nextUrl.searchParams.get("_id");
  console.log("-------------", id);
  const blog = await BlogModel.findById(id);
  fs.unlink(`./public${blog.image}`, () => {});
  await BlogModel.findByIdAndDelete(id);
  return NextResponse.json({ msg: "Blog Deleted" });
}
