'use client'
import { Box, Flex, Skeleton, SkeletonText } from "@chakra-ui/react";

const SkeletonCard = ({ cardminWidth = null }) => {
  return (
    <Box
      className="flex flex-col p-4 rounded-lg shadow-md transition-transform duration-200 ease-in-out"
      backgroundColor="white"
      boxShadow="rgba(0, 0, 0, 0.08) 0px 4px 12px"
      borderRadius="12px"
      minW={cardminWidth && cardminWidth}
      maxW="280px"
      w="100%"
      h="100%"
      overflow="hidden"
    >
      {/* Skeleton for Product Image */}
      <Skeleton
        borderRadius="lg"
        height="180px"
        width="100%"
        mb="4"
        startColor="gray.100"
        endColor="gray.300"
      />

      {/* Skeleton for Product Info */}
      <Flex flexDirection="column" justifyContent="space-between" gap="2">
        {/* Skeleton for Product Name */}
        <SkeletonText noOfLines={2} spacing="2" skeletonHeight="3" />
        
        {/* Skeleton for Price */}
        <Skeleton height="20px" width="80px" mt="2" borderRadius="lg" />

        {/* Skeleton for Select */}
        <Skeleton height="35px" mt="4" borderRadius="lg" />

        {/* Skeleton for Quantity and Add to Cart */}
        <Flex flexDirection="column" gap="3" alignItems="center" mt="2">
          {/* Skeleton for Plus, Minus, and Input Quantity */}
          <Flex alignItems="center" gap="2" width="100%" justifyContent="space-between">
            <Skeleton height="35px" width="35px" borderRadius="md" />
            <Skeleton height="35px" width="100%" borderRadius="md" />
            <Skeleton height="35px" width="35px" borderRadius="md" />
          </Flex>

          {/* Skeleton for Add to Cart Button */}
          <Skeleton height="35px" width="100%" mt="2" borderRadius="md" />
        </Flex>
      </Flex>
    </Box>
  );
};

export default SkeletonCard;
