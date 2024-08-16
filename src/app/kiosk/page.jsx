"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const Kiosk = ({ children }) => {
  const router = useRouter();
  useEffect(() => {
    router.push('/kiosk/categories')
  })
};

export default Kiosk;
