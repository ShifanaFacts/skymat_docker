"use client";
import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const page = () => {
  const router = useRouter();

  useEffect(() => {
    router.push("/online");
  });
  return <></>;
};

export default page;
