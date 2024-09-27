"use client";

import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from "react-responsive-carousel";
import HorizonatlScrollables from "@/components/common/HorizonatlScrollables";

const HomeCarousel = (
  {
    bannerImages = [],
    showCardOnTop = false
  }
  
) => {
  return (
    <div style={{ position: "relative" }}>
      {/* {showCardOnTop && <HorizonatlScrollables />} */}
      <Carousel
        autoPlay={true}
        axis="vertical"
        showIndicators={true}
        showThumbs={false}
        dynamicHeight={false}
        centerMode={true}
      >
        {bannerImages?.map((img, index) => (
          <div key={index}>
            <img src={img} 
            alt="banner image" />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default HomeCarousel;
