import Image from "next/image";

interface LocationsSpoilerProps {
  id: number;
  title: string;
  text: string;
  mainImage: string;
  image: string;
}

export default function LocationsSpoiler({
    text,
    title,
    image,
    mainImage
   
    
}: LocationsSpoilerProps) {
  return (
    <details open className="main-sloiler mb-[50px]" >
      <summary className="flex md:px-[15px] pl-[10px] pr-[40px] items-center relative flex-col md:flex-row rounded-[10px] main-summary justify-between cursor-pointer md:gap-[20px] gap-[10px]">
        <h3 className="text-[#292929] pt-[10px] md:py-[10px] pb-0 md:text-[24px] text-[20px] font-semibold leading-[110%] uppercase text-left locations-item-title mr-auto">
          {title}
        </h3>
        <Image
          src={image}
          alt="Icon"
          width={500}
          height={500}
          quality={100}
          className="md:h-[36px] h-[26px] w-auto locations-item-image my-[5px] mr-auto"
        />
        <Image
          src="/locations/arrow-up.svg"
          alt="Icon"
          width={100}
          height={100}
          className="md:w-[25px] md:h-[25px] w-[20px] h-[20px] locations-arrow absolute right-[10px] bottom-[50%] md:relative md:my-[10px]"
        />
        <hr className=" border-[#909090] mt-[17px] absolute md:bottom-[-17px] bottom-[-10px] left-0 w-full h-[1px] border-spoiler" />
      </summary>
      
      <div className="md:pt-[40px] pt-[30px] mt-[17px] border-t-[1px] border-[#909090]">
        <p className="text-[#292929] md:text-[20px] text-[16px] font-normal leading-[110%] text-left">
          {text}
        </p>
        <Image
          src={mainImage}
          alt="Services image"
          width={2000}
          height={2000}
          quality={100}
          className="md:h-[300px] w-[100%] rounded-[5px] object-cover mt-[20px]"
        />
      </div>
    </details>
  );
}
