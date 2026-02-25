import Image from "next/image";

export default function CareersHero() {
  return (
    <div className="careers-hero md:mb-[140px] mb-[100px]">
      <div className="relative">
        <Image
          src="/careers/careers-hero.png"
          width={2000}
          height={2000}
          alt="Careers"
          quality={100}
          className={`w-full lg:h-[500px] md:h-[350px] h-[180px] object-cover`}
        />
        <div className="absolute translate-x-[-50%] left-[50%] bottom-0">
          <h1 className=" text-[#292929] lg:text-[80px] md:text-[55px] text-[30px] font-semibold leading-[110%] uppercase bg-[#D2C7FF] rounded-[200px] md:py-[10px] md:px-[40px] py-[5px] px-[20px] w-fit mx-auto">
            CAREERS
          </h1>
        </div>
      </div>
      <div className="mx-auto w-fit md:mt-[50px] mt-[30px] text-center">
        <p className="text-[#292929] lg:text-[32px] md:text-[30px] text-[24px] font-semibold leading-[110%] uppercase">
          Want to join the NICE Global family?
          <span className="text-[#5D5BCF]"> Apply below!</span>
        </p>
      </div>
    </div>
  );
}
