import Image from "next/image";

interface ContactPageProps {
  id: number;
  text: string;
}

export function ContactPageItem({ text }: ContactPageProps) {
  return (
    <div className="max-w-[690px] flex items-start lg:gap-[30px] gap-[20px]">
      <Image
        src="/icon-checked.png"
        alt="Icon"
        width={100}
        height={100}
        className="h-[20px] w-[20px]"
      />
      <p className="text-[#292929] lg:text-[18px] text-[16px] font-normal leading-[110%]">
        {text}
      </p>
    </div>
  );
}
