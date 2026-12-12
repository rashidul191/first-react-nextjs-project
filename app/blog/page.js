import Link from "next/link";
import React from "react";
import thum from "@/public/assets/images/product-1.png";
import Image from "next/image";

export default function Blog() {
  return (
    <div className="p-5">
      Blog
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <li>
          <div>
            <Image src={thum} alt="thum image" placeholder="blur" />
          </div>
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
          <div>
            <Image src={thum} alt="thum image" placeholder="blur" />
          </div>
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
          <div>
            <Image src={thum} alt="thum image" placeholder="blur" />
          </div>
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
