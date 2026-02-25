"use client";
import { LogoItem } from "../elements/logo-item";
import { logoInfo } from "../../data/logoInfo";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

interface LogoPropsType {
  id: number;
  image: string;
}

interface AffiliatesPropsType {
  title: string;
}

export default function Affiliates({ title }:AffiliatesPropsType) {
  return (
    <div className="affiliates-section md:mb-[180px] mb-[80px]">
      <div className="text-center">
      {title && <h2 className="section-title text-center md:mb-[60px] mb-[30px]">{title}</h2>}
        <div className="affiliates-swiper overflow-x-hidden ">
          <Swiper
            modules={[Autoplay, FreeMode]}
            slidesPerView="auto"
            watchOverflow={true}
            observer={true}
            spaceBetween={30}
            loop={true}
            speed={3000}
            observeParents={true}
            simulateTouch={false}
            allowTouchMove={false}
            autoplay={{
              delay: 1,
            }}
            breakpoints={{
              1200: {
                spaceBetween: 130,
              },
              992: {
                spaceBetween: 80,
              },
            }}
          >
            {logoInfo.map((logo: LogoPropsType) => (
              <SwiperSlide key={logo.id}>
                <LogoItem id={logo.id} image={logo.image} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
