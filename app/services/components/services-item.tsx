import Image from "next/image";

interface ServicesPageProps {
  id: number;
  title: string;
  text: string;
  icon: string;
  image: string;
}

export function ServicesPageItem({
  image,
  text,
  title,
  icon,
}: ServicesPageProps) {
  return (
    <div className="lg:pl-[28px] lg:pr-0 md:px-[20px] px-0 py-[20px] border-t-[1px] border-[#909090] rounded-[10px] flex lg:flex-row flex-col items-start justify-between services-main-item lg:w-full w-fit mx-auto last:pb-0">
      <div className="flex items-start lg:gap-0 gap-[20px] lg:flex-row flex-col lg:mt-[10px] lg:mx-0">
        <Image
          src={icon}
          alt="Icon"
          width={100}
          height={100}
          className="md:h-[50px] md:w-[50px] h-[40px] w-[40px] lg:mr-[40px]"
        />
        <h3 className="text-[#292929] text-[20px] font-semibold leading-[110%] uppercase text-left services-item-title">
          {title}
        </h3>
      </div>
      <div className="flex xl:items-start lg:items-center lg:flex-row flex-col-reverse ">
        <p className="text-[#909090] text-[14px] font-normal leading-[110%] text-left max-w-[450px] services-item-text lg:mt-[10px]">
          {text}
        </p>
        <Image
          src={image}
          alt="Services image"
          width={500}
          height={500}
          className="h-[150px] w-auto rounded-[10px] mr-0 ml-[106px] services-item-image object-cover"
        />
      </div>
    </div>
  );
}
