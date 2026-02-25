import Link from "next/link";


interface hubProps {
  id: number;
  data: string;
  title: string;
  text: string;
  slug: string
}

export function HubItem({ title, data, text, slug }: hubProps) {
  return (
    <div className="flex justify-between flex-col md:flex-row gap-[20px] pt-[40px] pb-[25px] border-t-[1px] border-[#292929] last:pb-0 ">
        <div>
            <h3 className="md:text-[20px] text-[18px] text-[#292929] font-medium uppercase leading-[110%] md:mb-[40px] mb-[15px] md:max-w-[355px] max-w-full">{title}</h3>
            <span className="block px-[15px] py-[6px] bg-[#D2C7FF] rounded-[5px] text-[12px] text-[#292929] font-normal leading-[110%] w-fit">{data}</span>
        </div>
        <p className="text-[#909090] text-[14px] leading-[110%] font-normal block lg:max-w-[438px] md:max-w-[300px] max-w-full">{text}</p>
   <Link
      className=" relative transition-all md:text-[20px] text-[16px] text-[#292929] font-normal uppercase leading-[110%] read-button h-fit w-fit whitespace-nowrap"
      href={`/articles/${slug}`}
    >
     READ MORE
    </Link>
    </div>
  );
}
