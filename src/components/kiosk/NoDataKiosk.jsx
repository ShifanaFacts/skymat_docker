"use client";

import React from "react";
import styled from "styled-components";
import { Box, Skeleton, SkeletonCircle, SkeletonText } from "@chakra-ui/react";
const GlassmorphismContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  // background: rgba(0, 0, 0, 0.4); // Background to enhance the glass effect

  // Glassmorphism effect
  .glass {
    background: rgba(255, 255, 255, 0.1); // Semi-transparent white
    border-radius: 15px;
    padding: 20px;
    width: 80%;
    max-width: 500px;
    text-align: center;
    backdrop-filter: blur(10px); // Blur effect
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    color: #fff;
  }
`;

const NoData = () => {
  return (
    <div className="flex justify-center items-center w-full h-screen">
  <div className="bg-white bg-opacity-10 rounded-2xl p-[20px] w-[80%] max-w-[500px] text-center shadow-lg text-white">
        <h1>No Data Available</h1>
        <p>Please try again later.</p>
      </div>
    </div>
    // <Box
    //   display="flex"
    //   alignItems="center"
    //   color="gray.200"
    //   flexDirection="column"
    //   justifyContent="center"

    // >
    //   <Box
    //     display="flex"
    //     flexDirection="column"
    //     justifyContent="center"
    //     padding="1rem"
    //     width="300px"
    //     border="1px solid"
    //     borderColor="gray.200"
    //     borderRadius="md"
    //     boxShadow="md"
    //     marginLeft="2rem"
    //   >
    //     <Box display="flex" justifyContent="center" className="animate-pulse" position="relative">
    //       <Skeleton height="250px" width="250px" border="1px solid"/>
    //       <Box
    //       position="absolute"
    //       top="50%"
    //       left="50%"
    //       transform="translate(-50%, -50%)"
    //       color="gray.500"
    //       fontSize="lg"
    //     >
    //       <p>Loading...</p>
    //     </Box>
        
    //     </Box>

    //     <Skeleton height="20px" mt="20px" width="80%" />

    //     <Skeleton height="15px" mt="10px" width="60%" />

    //     <Box display="flex" flexDirection="column" gap="10px" mt="10px">
    //       <Box>
    //         <SkeletonText
    //           style={{ display: "flex", gap: "5px", alignItems: "center" }}
    //         >
    //           <Skeleton height="15px" width="50%" />
    //         </SkeletonText>
    //         <Skeleton height="15px" width="30%" />
    //       </Box>
    //     </Box>

    //     <Box display="flex" flexDirection={"column"} gap="10px" mt="10px">
    //       <Skeleton height="30px" width="100%" />
    //       <Skeleton height="30px" width="100%" />
    //     </Box>
    //   </Box>
    //   <div className="glass font-bold text-xl">
    //     <h1>No Data Available</h1>
    //     <p>Please try again later.</p>
    //   </div>
    // </Box>
  );
};

export default NoData;
