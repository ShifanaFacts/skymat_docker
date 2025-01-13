'use client'
import React from "react";
import { Box, Heading, Text, Grid, GridItem } from "@chakra-ui/react";
// import { motion } from "framer-motion";

// Motion components for animation
const MotionBox = (Box);
const MotionHeading = (Heading);
const MotionText = (Text);
const MotionGridItem = div;  // Animated version of GridItem

const AboutUs = () => {
  return (
    <Box p={6}>
      {/* Banner Section */}
      <MotionBox
        bgGradient="linear(to-r, blue.400, purple.600)"
        color="white"
        py={{ base: 12, md: 20 }}  // Responsive padding
        textAlign="center"
        mb={8}
        borderRadius="md"
        // maxWidth="1200px"  // Set max width
        overflow="hidden"  // Hide any overflow
        mx="auto"  // Center the Box horizontally
      >
        <MotionHeading
          as="h2"
          fontSize={{ base: "2xl", md: "4xl" }}  // Responsive font size
          mb={4}
       
        >
          About Us
        </MotionHeading>
        <MotionText
          fontSize={{ base: "lg", md: "xl" }}  // Responsive font size
    
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce sit amet magna eu libero
          fermentum aliquam.
        </MotionText>
      </MotionBox>

      {/* Grid Layout with Animated Items */}
      <Grid
        templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }}  // Responsive grid layout
        gap={8}
      >
        {/* Grid Item 1 */}
        <MotionGridItem
        style={{
          position: "static",
        }}
        
        >
          <Box
            p={8}
            bgGradient="linear(to-r, blue.400, purple.600)"
            borderRadius="md"
            boxShadow="xl"
            maxWidth="500px"  // Set max width for each item
            // // overflow="hidden"  // Hide overflow
            height="auto"
            mx="auto"  // Center each box
          >
            <Heading as="h3" fontSize="xl" color="white" mb={4}>
              Who We Are
            </Heading>
            <Text color="white" fontSize="md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae
              vestibulum. Curabitur ut mauris in velit vulputate hendrerit.
            </Text>
          </Box>
        </MotionGridItem>

        {/* Grid Item 2 */}
        <MotionGridItem
       
        >
          <Box
            p={8}
            bgGradient="linear(to-r, green.400, teal.600)"
            borderRadius="md"
            boxShadow="xl"
            maxWidth="500px"  // Set max width for each item
            // // overflow="hidden"  // Hide overflow
            height="auto"
            mx="auto"  // Center each box
          >
            <Heading as="h3" fontSize="xl" color="white" mb={4}>
              Our History
            </Heading>
            <Text color="white" fontSize="md">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem. Aenean euismod bibendum
              laoreet. Curabitur ut felis id arcu condimentum.
            </Text>
          </Box>
        </MotionGridItem>

        {/* Grid Item 3 */}
        <MotionGridItem
        
        >
          <Box
            p={8}
            bgGradient="linear(to-r, purple.400, pink.600)"
            borderRadius="md"
            boxShadow="xl"
            maxWidth="500px"  // Set max width for each item
            // // overflow="hidden"  // Hide overflow
            height="auto"
            mx="auto"  // Center each box
          >
            <Heading as="h3" fontSize="xl" color="white" mb={4}>
              Market Presence
            </Heading>
            <Text color="white" fontSize="md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec euismod, nisl eget
              consectetur scelerisque. Nulla facilisi.
            </Text>
          </Box>
        </MotionGridItem>

        {/* More Grid Items with Different Gradients */}
        {['Market Presence', 'Market Presence', 'Market Presence'].map((title, index) => (
          <MotionGridItem
            key={index}
          
          >
            <Box
              p={8}
              bgGradient={`linear(to-r, ${index === 0 ? 'orange.400' : index === 1 ? 'red.400' : 'yellow.400'}, ${index === 0 ? 'yellow.600' : index === 1 ? 'orange.600' : 'pink.600'})`}
              borderRadius="md"
              boxShadow="xl"
              maxWidth="500px"  // Set max width for each item
              // // overflow="hidden"  // Hide overflow
              height="auto"
              mx="auto"  // Center each box
            >
              <Heading as="h3" fontSize="xl" color="white" mb={4}>
                {title}
              </Heading>
              <Text color="white" fontSize="md">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec euismod, nisl eget
                consectetur scelerisque. Aenean pharetra orci non erat luctus malesuada.
              </Text>
            </Box>
          </MotionGridItem>
        ))}
      </Grid>
    </Box>
  );
};

export default AboutUs;
