"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import { ServicesItem } from "../elements/services-item";
import { servicesInfo } from "../../data/servicesInfo";
import 'swiper/css/navigation';

const ServicesSwiper: React.FC = () => {
  interface SlidePropsType {
    id: number;
    title: string;
    text: string;
    icon: string;
    bgImage: string;
  }
  return (
    <Swiper
      modules={[Navigation, EffectCoverflow]}
      speed={600}
      initialSlide={3}
      slidesPerView="auto"
      autoHeight={false}
      effect="coverflow"
      centeredSlides={true}
      slideToClickedSlide={true}
      loop={true}
      coverflowEffect={{
        rotate: 0,
        stretch: 40,
        depth: 0,
        modifier: 3.8,
        slideShadows: false,
      }}
      navigation={{
        prevEl: ".swiper-services-prev",
        nextEl: ".swiper-services-next",
      }}
    >
      {servicesInfo.map((service: SlidePropsType) => (
        <SwiperSlide key={service.id}>
          <ServicesItem
            id={service.id}
            icon={service.icon}
            text={service.text}
            bgImage={service.bgImage}
            title={service.title}
          />
        </SwiperSlide>
      ))}
         <div className="arrows-wrapper mx-auto flex justify-center items-center gap-[70px] mt-[71px]">
              <div
                className={`${[ "swiper-services-prev cursor-pointer" ]}`}
              >
                <Image
                  src="/icon-left.png"
                  alt="Slider Arrow"
                  width={100}
                  height={100}
                  className={` ${[ "w-10 h-10" ]}`}
                />
              </div>
              <div
                className={` ${[ "swiper-services-next cursor-pointer" ]}`}
              >
                <Image
                  src="/icon-right.png"
                  alt="Slider Arrow"
                  width={100}
                  height={100}
                  className={` ${[ "w-10 h-10" ]}`}
                />
              </div>
            </div>
    </Swiper>
  );
};

export default ServicesSwiper;
