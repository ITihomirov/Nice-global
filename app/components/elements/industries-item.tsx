import Image from "next/image";

interface industriesProps {
  id: number;
  image: string;
  title: string;
}

export function IndustriesItem({ title, image }: industriesProps) {
  return (
    <div className="flex items-center gap-[15px] md:p-[30px] p-[20px] rounded-[60px] bg-[#fff] hover:bg-[#D2C7FF] transition-all cursor-pointer w-max">
      <h3 className="md:text-[28px] text-[22px] text-[#292929] font-medium leading-[110%] whitespace-nowrap">
        {title}
      </h3>
      <Image
        src={image}
        width={100}
        height={100}
        alt="Icon image"
        quality={100}
        className="md:h-[31px] md:w-[31px] h-[25px] w-[25px]"
      />
    </div>
  );
}
