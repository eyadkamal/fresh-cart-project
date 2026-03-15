"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { category } from "@/types/category.type";

export default function CategoriesSwier({
  categories,
}: {
  categories: category[];
}) {
  return (
    <>
      <div className="conteiner w-[80%] mx-auto">
        <h4 className="font-semibold text-2xl m-2">Shop Popular Categories</h4>
        <Swiper
          spaceBetween={0}
          slidesPerView={5}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
          modules={[Autoplay]}
          autoplay={{
            delay: 600,
          }}
        >
          {categories.map((categ: category) => {
            return (
              <SwiperSlide>
                <img
                  src={categ.image}
                  alt="categ.img"
                  className="w-full h-50 object-center"
                />
                <p className="text-center">{categ.name}</p>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
}
