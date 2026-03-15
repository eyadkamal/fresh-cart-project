"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import img1 from "../../../../public/images/grocery-banner-2.jpeg";
import img2 from "../../../../public/images/grocery-banner.png";

import img3 from "../../../../public/images/slider-image-1.jpeg";
import img4 from "../../../../public/images/slider-image-2.jpeg";
import img5 from "../../../../public/images/slider-image-3.jpeg";
import Image from "next/image";
import { Autoplay } from "swiper/modules";

export default function Minslider() {
  return (
    <>
      <div className="container flex w-[80%] mx-auto my-8">
        <div className="w-3/4">
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            onSlideChange={() => console.log("slide change")}
            onSwiper={(swiper) => console.log(swiper)}
            modules={[Autoplay]}
            autoplay={{
              delay: 600,
            }}
          >
            <SwiperSlide>
              <Image
                className="w-full h-100 object-center"
                src={img1}
                alt="img-1"
              />{" "}
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className="w-full h-100 object-center"
                src={img4}
                alt="img-1"
              />{" "}
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className="w-full h-100 object-center"
                src={img5}
                alt="img-1"
              />{" "}
            </SwiperSlide>
          </Swiper>
        </div>

        <div className="w-1/4">
          <Image
            className="w-full h-50 object-center"
            src={img2}
            alt="img-2"
          />
          <Image
            className="w-full h-50 object-center"
            src={img4}
            alt="img-4"
          />
        </div>
      </div>
    </>
  );
}
