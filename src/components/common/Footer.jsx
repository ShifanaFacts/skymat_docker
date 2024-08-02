// components/Footer.js
import React from 'react';
import { Box, Flex, Text, Link, IconButton, VStack, HStack, Divider } from '@chakra-ui/react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <Box as="footer" bg="#1a3636" color="white" py={8} style={{
      marginTop: "auto"
    }}>
      <Flex
        direction={{ base: 'column', md: 'row' }}
        align="center"
        justify="space-between"
        maxW="1200px"
        mx="auto"
        px={4}
      >
        <VStack spacing={4} align="start" mb={{ base: 6, md: 0 }}>
          <Text fontSize="lg" fontWeight="bold">SKYMAT</Text>
          <Text>© {new Date().getFullYear()} SKYMAT. All rights reserved.</Text>
        </VStack>
        <HStack spacing={6} mb={{ base: 6, md: 0 }}>
          <Link href="#about" _hover={{ textDecoration: 'underline' }}>About Us</Link>
          <Link href="#services" _hover={{ textDecoration: 'underline' }}>Services</Link>
          <Link href="#contact" _hover={{ textDecoration: 'underline' }}>Contact</Link>
          <Link href="#privacy" _hover={{ textDecoration: 'underline' }}>Privacy Policy</Link>
        </HStack>
        <HStack spacing={4}>
          <IconButton
            as="a"
            href="https://facebook.com"
            aria-label="Facebook"
            icon={<FaFacebookF />}
            variant="outline"
            colorScheme="whiteAlpha"
          />
          <IconButton
            as="a"
            href="https://twitter.com"
            aria-label="Twitter"
            icon={<FaTwitter />}
            variant="outline"
            colorScheme="whiteAlpha"
          />
          <IconButton
            as="a"
            href="https://instagram.com"
            aria-label="Instagram"
            icon={<FaInstagram />}
            variant="outline"
            colorScheme="whiteAlpha"
          />
          <IconButton
            as="a"
            href="https://linkedin.com"
            aria-label="LinkedIn"
            icon={<FaLinkedinIn />}
            variant="outline"
            colorScheme="whiteAlpha"
          />
        </HStack>
      </Flex>
      <Divider borderColor="gray.600" my={6} />
      <Box textAlign="center">
        <Text fontSize="sm">
          Designed and developed by <Link href="https://yourwebsite.com" isExternal color="teal.300">FACTS</Link>
        </Text>
      </Box>
    </Box>
  );
};

export default Footer;
