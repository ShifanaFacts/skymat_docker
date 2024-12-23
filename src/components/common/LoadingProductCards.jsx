"use client";

import React from "react";
import styled from "styled-components";
import { Box, Skeleton, SkeletonText } from "@chakra-ui/react";

const ProdctLoading = () => {
  return (
    <Box
      display="flex"
      alignItems="center"
      color="gray.200"
      flexDirection="column"
      justifyContent="center"
    >
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        padding="1rem"
        width="300px"
        border="1px solid"
        borderColor="gray.200"
        borderRadius="md"
        boxShadow="md"
        marginLeft="2rem"
      >
        <Box
          display="flex"
          justifyContent="center"
          className="animate-pulse"
          position="relative"
        >
          <Skeleton height="250px" width="250px" border="1px solid" />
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

        <Skeleton height="20px" mt="20px" width="80%" />
        <Skeleton height="15px" mt="10px" width="60%" />

        <Box display="flex" flexDirection="column" gap="10px" mt="10px">
          <Box>
            <SkeletonText
              style={{ display: "flex", gap: "5px", alignItems: "center" }}
            >
              <Skeleton height="15px" width="50%" />
            </SkeletonText>
            <Skeleton height="15px" width="30%" />
          </Box>
        </Box>

        <Box display="flex" flexDirection={"column"} gap="10px" mt="10px">
          <Skeleton height="30px" width="100%" />
          <Skeleton height="30px" width="100%" />
        </Box>
      </Box>
      {/* <div className="glass font-bold text-xl">
        <h1>No Data Available</h1>
        <p>Please try again later.</p>
      </div> */}
    </Box>
  );
};
// ----------------------------------------------------------
const LoadingProductCards = () => {
  const loadingItems = Array.from({ length: 8 });

  return (
    <div className="flex flex-row flex-wrap flex-between gap-7 justify-center">
      {loadingItems.map((_, index) => (
        <ProdctLoading key={index} />
      ))}
    </div>
  );
};

export default LoadingProductCards;
