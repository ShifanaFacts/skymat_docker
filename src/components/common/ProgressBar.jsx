"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

NProgress.configure({ showSpinner: false });

const ProgressBar = () => {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => {
      NProgress.start();
    };

    const handleRouteComplete = () => {
      NProgress.done();
    };

    handleRouteChange(); 

    router.push(router.asPath);
   
    handleRouteComplete();

    return () => {
      NProgress.done(); 
    };
  }, [router]);

  return null; 
};

export default ProgressBar;
