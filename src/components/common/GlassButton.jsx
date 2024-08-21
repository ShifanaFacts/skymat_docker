"use client";
import { useState } from "react";
import { useMediaQuery } from "@chakra-ui/react";

const GlassButton = ({ text, onClick }) => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    const [isHovered, setIsHovered] = useState(false);

    const buttonStyle = {
        width:isLargerThan576?"auto":"100%",
        padding: isLargerThan576?'12px 36px':'10px 20px',
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#ffffff',
        background: 'linear-gradient(90deg, rgba(8, 113, 184, 0.9) 40%, rgba(86, 61, 145, 0.9) 61%)',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        borderRadius: '8px',
        backdropFilter: 'blur(15px) saturate(150%)',
        WebkitBackdropFilter: 'blur(15px) saturate(150%)',
        boxShadow: "rgba(0, 0, 0, 0.09) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px",
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)', // Add transform on hover
        boxShadow: isHovered ? "rgba(0, 0, 0, 0.2) 0px 6px 20px" : "rgba(0, 0, 0, 0.1) 0px 4px 12px", // Increase shadow on hover
    };

    return (
        <button
            onClick={onClick}
            style={buttonStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}>
            {text}
        </button>
    );
};


export default GlassButton;
