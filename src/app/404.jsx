import Link from 'next/link';
import { Box, Heading, Text, Button } from '@chakra-ui/react';

export default function Custom404() {
  return (
    <Box textAlign="center" py={10} px={6}>
      <Heading as="h1" size="2xl" mb={4}>
        404
      </Heading>
      <Text fontSize="lg" mb={6}>
        Oops! The page you’re looking for doesn’t exist.
      </Text>
      <Link href="/" passHref>
        <Button colorScheme="teal">Go to Home</Button>
      </Link>
    </Box>
  );
}
