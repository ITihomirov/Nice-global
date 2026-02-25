import Image from "next/image";

export default function ServicesHero() {
  return (
    <div className="services-hero mt-[30px] mb-[80px] flex lg:flex-row flex-col xl:gap-[118px] lg:gap-[80px] md:gap-[50px] gap-[30px] items-center">
        <h2 className="xl:text-[80px] lg:text-[55px] text-[35px] text-[#292929] leading-[110%] font-semibold uppercase text-center lg:text-left">
            services
        </h2>
        <Image
            src="/services/services-hero.png"
            width={1200}
            height={1200}
            alt="Hero image"
            quality={100}
            className="object-contain w-full rounded-tl-[1000px] rounded-bl-[1000px] services-hero-image"
        />
    </div>
  );
}
