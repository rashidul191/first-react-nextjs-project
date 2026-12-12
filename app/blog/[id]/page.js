import Button from "@/app/components/Button";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";


export default async function BlogDetail({ params }) {
  let { id } = await params;
  if (!["1", "2", "3"].includes(id)) {
    notFound();
  }
  return (
    <div>
      The Blog id is: - {id}
   
      <Button />
    </div>
  );
}
