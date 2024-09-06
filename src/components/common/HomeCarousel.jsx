"use client";

import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import HorizonatlScrollables from "@/components/common/HorizonatlScrollables";

const HomeCarousel = () => {
  return (
    <div style={{ position: "relative" }}>
    <HorizonatlScrollables />
      <Carousel
        autoPlay={true}
        axis="vertical"
        showIndicators={true}
        showThumbs={false}
      >
        <div>
          <img src="/assets/images/banner/banner1.jpg" />
        </div>
        <div>
          <img src="/assets/images/banner/banner2.jpg" />
        </div>
        <div>
          <img src="/assets/images/banner/banner3.jpg" />
        </div>
      </Carousel>
    </div>
  );
};

export default HomeCarousel;
