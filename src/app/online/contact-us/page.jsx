"use client";
import React from "react";
import ContactForm from "@/components/common/ContactForm";
import { useMediaQuery } from "@chakra-ui/react";

const Page = () => {
  const isSmallScreen = useMediaQuery("(max-width: 468px)");

  return (
    <div className="min-h-screen px-8 py-8 sm:px-3 bg-white flex flex-col items-center gap-10">
      {/* Header Section */}
      <div className="text-center w-full max-w-screen-xl mb-10">
        <h1
          className={`font-bold text-[#0b60b0] mb-5 ${
            isSmallScreen ? "text-2xl" : "text-4xl"
          }`}
        >
          Get in Touch
        </h1>
        <p
          className={`${
            isSmallScreen ? "text-sm" : "text-lg"
          } leading-7 text-gray-600`}
        >
          Have questions or need assistance? Reach out to us using the contact
          form or find us at our office locations below.
        </p>
      </div>

      {/* Form and Map Layout */}
      <div className="flex flex-col sm:flex-row gap-10 w-full max-w-screen-xl items-stretch">
        {/* Form */}
        <div className="flex-1 bg-white p-8 sm:p-6 rounded-md border border-gray-300 flex flex-col justify-center">
          <ContactForm />
        </div>

        {/* Maps */}
        <div className="flex-1 flex flex-col gap-5 min-h-full">
          <iframe
            className="w-full h-1/2 rounded-lg border-none shadow-md transition-transform duration-300 ease-in-out hover:scale-[1.02]"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3637.3486345836486!2d55.693392075436236!3d25.543366477489652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f812e4df861%3A0xdf74490688361b0f!2sSkymat%20Building%20Materials%20Trading%20LLC%2C%20Umm%20Al%20Quwain!5e1!3m2!1sen!2sae!4v1734959351472!5m2!1sen!2sae"
            allowFullScreen
            loading="lazy"
          ></iframe>
          <iframe
            className="w-full h-1/2 rounded-lg border-none shadow-md transition-transform duration-300 ease-in-out hover:scale-[1.02]"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3646.4881397516842!2d55.55495987542628!3d25.240445177683213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef58b9846cdaaeb%3A0x5705953bce0df947!2sSkymat%20Building%20Materials%20Trading%20LLC%2C%20Sharjah%20Branch!5e1!3m2!1sen!2sae!4v1734959391581!5m2!1sen!2sae"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Page;
