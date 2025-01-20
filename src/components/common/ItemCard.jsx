"use client";

import { Box, Image, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMediaQuery } from "@chakra-ui/react";

const ItemCard = ({ category }) => {
  const [isLargerThan1024px] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan768px] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan576px] = useMediaQuery("(min-width: 576px)");
  const [isLargerThan480px] = useMediaQuery("(min-width: 480px)");

  const router = useRouter();

  const cardWidth = isLargerThan1024px
    ? "300px"
    : isLargerThan768px
      ? "260px"
      : "100%";
  const cardHeight = isLargerThan1024px ? "350px" : isLargerThan768px ? "300px" : isLargerThan480px ? "250px" : "200px";

  return (
    <Link prefetch={true} href={`/online/shop/${category?.STK_GRP1_DOCNO}/${category?.STK_GRP1_DESC}`}>
      <Box
        position="relative"
        overflow="hidden"
        borderRadius="15px"
        boxShadow="lg"
        transition="transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out"
        cursor="pointer"
        w={cardWidth}
        h={cardHeight}
      >
        <Image
          src={category?.DED_FILE_NAME}
          alt={category?.STK_GRP1_DESC}
          objectFit="cover"
          w="100%"
          h="100%"
        />
        <Box
          position="absolute"
          bottom="20px"
          left="20px"
          right="20px"
          textAlign="center"
          zIndex="10"
          color="white"
          fontWeight="bold"
          fontSize={isLargerThan576px ? "xl" : "12px"}
          background="rgba(0, 0, 0, 0.6)"
          p={"10px"}
          borderRadius="10px"
          backdropFilter="blur(10px)"
        >
          <Text sx={{
            fontSize: !isLargerThan480px ? "8px" : "16px"
          }}>{category?.STK_GRP1_DESC}</Text>
        </Box>
        <Box
          position="absolute"
          top="0"
          left="0"
          right="0"
          bottom="0"
          zIndex="5"
          pointerEvents="none"
          borderRadius="15px"
        />
      </Box>
    </Link>
  );
};

export default ItemCard;
