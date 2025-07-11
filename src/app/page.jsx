"use client";
import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const page = () => {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    router.push("/online");
    const token = localStorage.getItem("token");

    if (pathname.includes("online") && token === "admin") {
      localStorage.removeItem("token");
    }
  });
  return <></>;
};

export default page;
