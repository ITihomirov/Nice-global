import Image from "next/image";

interface SlideProps {
  id: number;
  title: string;
  text: string;
  icon: string;
  bgImage: string;
}

export function ServicesItem({ title, text, icon, bgImage, id }: SlideProps) {
  return (
    <div
      className="relative rounded-[10px] md:p-[30px] p-[10px] md:h-[360px] h-[250px] service-card md:w-[306px] w-full overflow-hidden "
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute bottom-0 left-0 right-0 md:pb-[30px] pb-[15px] md:px-[30px] px-[15px]">
      <Image
        src={icon}
        alt="Service icon"
        width={100}
        height={100}
        className="md:h-[55px] md:w-[55px] w-[40px] h-[40px] mr-auto service-icon"
      />
        <h3 className="md:text-[16px] text-[14px] text-[#292929] leading-[110%] font-semibold uppercase mr-auto service-title md:mt-[15px] mt-[10px]">
          {title}
        </h3>
        <p className="text-[#EEE] md:text-[14px] text-[12px] font-normal leading-[110%] md:mt-[15px] mt-[10px] text-service">
          {text}
        </p>
      </div>
    </div>
  );
}
