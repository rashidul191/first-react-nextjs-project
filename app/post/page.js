import getApiData from "@/lib/getApiData";
import Link from "next/link";
import React from "react";

export async function generateMetadata() {
  return {
    title: "Post Page",
    description: "Page Description",
    keywords: ["Blog", "Articles", "post"],
  };
}

export default async function Post() {
  let posts = await getApiData("/posts");
  return (
    <div className="p-5">
      All API Posts
      <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {posts?.map((item) => (
          <li key={item?.id}>
            <p>ID: {item?.id}</p>
            <p>{item?.title}</p>
            <div className="">
              <Link
                className="bg-green-500 rounded-sm px-2 py-1"
                href={`/post/${item?.id}`}
              >
                Read More
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
