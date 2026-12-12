import getApiData from "@/lib/getApiData";
import React from "react";

export default async function PostDetails({ params }) {
  let { id } = await params;
  let post = await getApiData(`/posts/${id}`);

  return (
    <div>
      <h1>Title: {post.title}</h1>
      <p>Description: {post.body}</p>
    </div>
  );
}
