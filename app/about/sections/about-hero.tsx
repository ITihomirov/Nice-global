import Image from "next/image";

export default function AboutHero() {
  return (
    <div className="about-hero md:mb-[180px] mt-[30px] mb-[80px] grid lg:grid-cols-[0.68fr_1fr] grid-cols-1 xl:gap-[10vw] lg:gap-[100px] gap-[50px] items-center">
      <div className="text-left pr-[20px] md:pr-0">
        <h2 className="xl:text-[70px] lg:text-[50px] text-[35px] text-[#292929] leading-[110%] font-semibold md:mb-[40px] mb-[30px] uppercase max-w-[492px]">
          Welcome to NICE Global
        </h2>
        <p className="md:text-[20px] text-[18px] text-[#909090] font-normal leading-[110%] max-w-[463px]">
          Located in the vibrant city of Montego Bay, Jamaica, and with an
          extended presence in the Philippines, we stand as a beacon of
          excellence in the realm of business solutions. NICE Global is more
          than just a name; it`s a testament to our commitment to providing
          unparalleled business services worldwide.
        </p>
      </div>
      <Image
        src="/about/about-hero.png"
        width={1200}
        height={1200}
        alt="Hero image"
        quality={100}
        className="object-contain w-full rounded-tl-[20px] rounded-bl-[20px] about-hero-image"
      />
    </div>
  );
}
