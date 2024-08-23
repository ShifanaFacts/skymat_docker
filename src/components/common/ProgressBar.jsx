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

    handleRouteChange(); // Manually start on component mount
    
    // Manual route change handling in Next.js App Router
    // You can trigger NProgress manually when you know a route change will occur
    router.push(router.asPath); // This triggers a rerender

    // Stop NProgress once the page is ready
    handleRouteComplete();

    return () => {
      NProgress.done(); // Ensure progress bar is done when component unmounts
    };
  }, [router]);

  return null; // No UI for this component
};

export default ProgressBar;
