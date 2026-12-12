"use client";
import React from "react";

export default function Button() {
  return (
    <div>
      <button
        className="bg-green-600 px-4 py-1 rounded-sm"
        onClick={() => console.log("clicked here")}
      >
        Click Here
      </button>
    </div>
  );
}
