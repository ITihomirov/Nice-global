import Image from "next/image";
import Link from "next/link";

interface BeliefProps {
  id: number;
  text: string;
  image: string;
}

export function BeliefItem({ image, text }: BeliefProps) {
  return (
    <Link href="/about" className="h-full block">
    <div className="h-full md:px-[21px] md:py-[17px] py-[15px] px-[17px] border-t-[1px] border-b-[1px] border-[#909090] rounded-[10px] flex flex-col justify-center">
      <Image
        src={image}
        alt="Icon"
        width={500}
        height={500}
        className="h-[30px] w-[30px] mx-auto mb-[10px]"
      />

      <p className="text-[#292929] text-[12px] font-semibold leading-[110%] text-center max-w-[120px] mx-auto">
        {text}
      </p>
    </div>
    </Link>
  );
}
