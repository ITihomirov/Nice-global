"use client";
import { IndustriesItem } from "../elements/industries-item";
import { industriesInfo1 } from "../../data/industriesInfo-1";
import { industriesInfo2 } from "../../data/industriesInfo-2";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

interface industriesPropsType {
  id: number;
  title: string;
  image: string;
}

export default function Industries() {
  return (
    <div className="industries-section md:mb-[180px] mb-[80px]">
      <div className="md:mb-[60px] mb-[30px] text-center">
        <h2 className="section-title md:mb-[40px] mb-[30px]" id="industries">industries</h2>
        <p className="gray-text max-w-[1100px] mx-auto px-[20px]">
          At NICE Global, our expertise isn`t confined to just one sector. Our
          versatility extends across a multitude of industries, each with its
          unique challenges and demands. Whether it`s helping travel agencies
          navigate the intricacies of customer bookings, aiding educational
          institutions in streamlining student interactions, or powering
          e-commerce platforms to optimize their customer journeys, we`ve got it
          covered. Our adeptness extends to traditional retail spaces, ensuring
          seamless customer experiences, while in the telecommunications realm,
          we bridge communication gaps with finesse. For direct response
          initiatives, we`re the responsive backbone you can count on, and when
          it comes to utilities and healthcare, our focus is unwavering in
          delivering top-tier support. Even in sensitive sectors like
          collections, our approach is balanced, effective, and empathetic.
          Across the board, NICE Global is your partner, championing excellence
          irrespective of the industry.
        </p>
      </div>
      <div className="w-full industries-swiper mb-[30px]">
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView="auto"
          watchOverflow={true}
          observer={true} 
          spaceBetween={30}
          loop={true}
          speed={6000}
          observeParents={true}
          simulateTouch={false}
          allowTouchMove={false}
          autoplay={{
            delay: 10, 
            disableOnInteraction: false,
          }}
          breakpoints={{
            992: {
              speed: 4000,
            },
          }}
        >
          {industriesInfo1.map((industries: industriesPropsType) => (
            <SwiperSlide key={industries.id}>
              <IndustriesItem
                id={industries.id}
                title={industries.title}
                image={industries.image}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="w-full services-swiper industries-swiper">
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView="auto"
          watchOverflow={true}
          observer={true} 
          spaceBetween={30}
          loop={true} 
          speed={10000}
          observeParents={true}
          simulateTouch={false}
          allowTouchMove={false}
          autoplay={{
            delay: 1000, 
            reverseDirection: true,
          }}
          breakpoints={{
            992: {
              speed: 20000,
            },
          }}
          
        >
        {industriesInfo2.map((industries: industriesPropsType) => (
            <SwiperSlide key={industries.id}>
              <IndustriesItem
                id={industries.id}
                title={industries.title}
                image={industries.image}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
