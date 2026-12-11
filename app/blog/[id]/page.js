import React from "react";

export default async function BlogDetail({ params }) {
  let { id } = await params;
  return <div>The Blog id is: - {id}</div>;
}
