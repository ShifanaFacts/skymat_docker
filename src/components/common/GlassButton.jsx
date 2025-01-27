"use client";
import { Button } from "@chakra-ui/react";

const GlassButton = ({ text, onClick }) => {
    return (
        <Button
            onClick={onClick}
            width="100%"
            padding={{ base: '10px', md: '12px' }} 
            fontSize={{ base: '10px', md: '16px' }} 
            fontWeight="bold"
            color="#ffffff"
            background="linear-gradient(90deg, rgba(8, 113, 184, 0.9) 40%, rgba(86, 61, 145, 0.9) 61%)"
            border="1px solid rgba(255, 255, 255, 0.4)"
            borderRadius="8px"
            backdropFilter="blur(15px) saturate(150%)"
            transition="all 0.3s ease"
            _hover={{
                transform: 'translateY(-2px)',
                boxShadow: "rgba(0, 0, 0, 0.2) 0px 6px 20px"
            }}
            _focus={{
                outline: "none"
            }}
        >
            {text}
        </Button>
    );
};

export default GlassButton;
