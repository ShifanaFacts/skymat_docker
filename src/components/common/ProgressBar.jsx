"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import NProgress from "nprogress";
import "nprogress/nprogress.css"; 

NProgress.configure({ showSpinner: false }); 

const ProgressBar = () => {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Start NProgress when the pathname changes
    const handleRouteChange = () => {
        NProgress.start();
    };
    
    // Stop NProgress when the route has changed
    const handleRouteComplete = () => {
        NProgress.done()};

    handleRouteChange(); // Trigger NProgress on initial load

    // Listen for pathname changes
    router.prefetch(pathname);
    router.push(pathname);

    handleRouteComplete(); 

    return () => {
      NProgress.done(); 
    };
  }, [pathname, router]);

  return null; 
};

export default ProgressBar;
