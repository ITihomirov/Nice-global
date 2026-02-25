"use client";
import Image from "next/image";
import Button from "../elements/button";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className="hero-section md:mb-[60px] mb-[80px] flex items-center lg:flex-row flex-col mt-[30px]">
      <div className="max-w-[565px]">
        <p className="text-[#5D5BCF] md:text-[18px] text-[16px] leading-[110%] uppercase font-normal">
          Affordability. Proximity. Culture.
        </p>
        <h1 className="text-[#292929] md:text-[44px] text-[30px] leading-[110%] uppercase font-medium md:mt-[20px] md:mb-[40px] mt-[15px] mb-[30px]">
          Empowering Businesses Worldwide
        </h1>
        <p className="gray-text max-w-[509px]">
          Nestled in the heart of Montego Bay, Jamaica, and extending its
          footprint to the Philippines, NICE Global is a leader in providing
          top-notch business solutions. We`re not just a service provider; we`re
          your partner in progress. With our comprehensive suite of turnkey
          services, we`re dedicated to enhancing customer loyalty, optimizing
          operational costs, and driving robust revenue growth for your company.
          Dive in with NICE Global, and let`s build a brighter business future
          together.
        </p>
        <Button text="Get started" additionalClass={`lg:mt-[45px] mt-[25px]`} onClick={() => scrollToSection("contact")} />
      </div>
      <div className="lg:ml-[-34px] lg:mt-[0px] mt-[40px] hero-image-wrapper">
        <Image
            src="/home/hero-image.png"
            width={1200}
            height={1200}
            alt="Hero image"
            quality={100}
            className="hero-image object-contain md:h-[608px] h-100% w-full"
        />
      </div>
    </section>
  );
}
