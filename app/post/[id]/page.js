import getApiData from "@/lib/getApiData";
import React, { Suspense } from "react";

export async function generateMetadata({ params }) {
  let { id } = await params;
  let post = await getApiData(`/posts/${id}`);
  return {
    title: post.title,
    description: post.body,
  };
}

export default async function PostDetails({ params }) {
  let { id } = await params;
  let post = await getApiData(`/posts/${id}`);
  let comments = await getApiData(`/posts/${id}/comments`);

  return (
    <div>
      <h1>Title: {post.title}</h1>
      <p>Description: {post.body}</p>

      <div className="mt-10">
        <Suspense fallback={<p>Loading comments...</p>}>
          <ul>
            {comments?.map((item) => (
              <li key={item.id}>{item.body}</li>
            ))}
          </ul>
        </Suspense>
      </div>
    </div>
  );
}
