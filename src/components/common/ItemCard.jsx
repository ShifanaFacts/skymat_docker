"use client";

import { Box, Image, Text } from "@chakra-ui/react";

const ItemCard = ({ category }) => {
  return (
    <Box
      position="relative"
      overflow="hidden"
      borderRadius="15px"
      boxShadow="lg"
      transition="transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out"
      _hover={{
        transform: "scale(1.05)",
        boxShadow: "xl",
      }}
      background="linear-gradient(135deg, #1e2a78 0%, #2874f0 100%)"
      cursor="pointer"
      w="300px"
      h="350px"
    >
      <Image
        src={category.image}
        alt={category.name}
        objectFit="cover"
        w="100%"
        h="100%"
        filter="brightness(0.7) contrast(1.2)"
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
        fontSize="xl"
        background="rgba(0, 0, 0, 0.6)"
        p="10px"
        borderRadius="10px"
        backdropFilter="blur(10px)"
      >
        <Text>{category.name}</Text>
      </Box>
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="linear-gradient(135deg, rgba(46, 49, 146, 0.6), rgba(66, 165, 245, 0.6))"
        zIndex="5"
        pointerEvents="none"
        borderRadius="15px"
        mixBlendMode="overlay"
      />
    </Box>
  );
};

export default ItemCard;
