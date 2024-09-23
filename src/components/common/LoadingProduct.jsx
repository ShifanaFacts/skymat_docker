'use client'

import React from "react";
import { Box, Skeleton, SkeletonCircle, SkeletonText,useMediaQuery } from "@chakra-ui/react";

//
function LoadingProduct() {

  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  return (
    <Box
      display="flex"
      alignItems="center"
      color="gray.200"
      flexDirection="column"
      height="40vh"
      width="100%"
      justifyContent="center"
    >
      <Box
        display="flex"
        justifyContent="center"
        className="animate-pulse"
        position="relative"
         alignItems="center"
      >
        <Skeleton
          height={isLargerThan576?"200px":"150px"}
          width={isLargerThan576?"500px":"300px"}
          borderRadius="1rem"
          border="1px solid"
        />
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          color="gray.500"
          fontSize="lg"
        >
          <p>Loading...</p>
        </Box>
      </Box>
    </Box>
  );
}

export default LoadingProduct;
