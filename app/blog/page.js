import Link from "next/link";
import React from "react";

export default function Blog() {
  return (
    <div>
      Blog
      <ul className="grid grid-cols-3 gap-5">
        <li>
          <p>Blog - 1</p>
          <p>Lorem ipsum dolor sit amet.</p>
          <Link
            href={"/blog/1"}
            className="bg-green-600 p-3 rounded text-white font-bold"
          >
            Read More
          </Link>
        </li>
        <li>
          <p>Blog - 2</p>
          <p>Lorem ipsum dolor sit amet.</p>
          <Link
            href={"/blog/2"}
            className="bg-green-600 p-3 rounded text-white font-bold"
          >
            Read More
          </Link>
        </li>
        <li>
          <p>Blog - 3</p>
          <p>Lorem ipsum dolor sit amet.</p>
          <Link
            href={"/blog/3"}
            className="bg-green-600 p-3 rounded text-white font-bold"
          >
            Read More
          </Link>
        </li>
      </ul>
    </div>
  );
}
