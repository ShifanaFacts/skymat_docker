"use client";

import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";

const HomeCarousel = () => {
  return (
    <Carousel
    autoPlay={true}
    axis="vertical"
    showIndicators={true}
    showThumbs={false}
    >
      <div>
        <img src="/assets/images/banner/banner1.jpg" alt=""/>
      </div>
      <div>
        <img src="/assets/images/banner/banner2.jpg" alt=""/>
      </div>
      <div>
        <img src="/assets/images/banner/banner3.jpg" alt=""/>
      </div>
    </Carousel>
  );
};

export default HomeCarousel;
