"use client";
import Image from "next/image";

export default function PageNotFound() {
  return (
    <div className="flex items-center justify-center h-screen w-screen">
      <div className="flex items-center justify-center flex-col    ">
        <img
          src="/assets/images/exception/not-found.jpg"
          alt="something went wrong"
          style={{
            width: "100vw",
            height: "100%",
            objectFit: "stretch",
            overflow: "hidden",
          }}
        />
      </div>
    </div>
  );
}
