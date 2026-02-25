import Link from "next/link";

interface MainHubProps {
  id: number;
  data: string;
  nice: string;
  title: string;
  text: string;
  tag: string;
  bgImage: string;
  hubType: string;
  slug: string
}

export default function MainHubItem({
  slug,
  data,
  nice,
  title,
  text,
  tag,
  bgImage,
  hubType,
}: MainHubProps) {
  return (
    <div
      className={`main-hub-item ${hubType} border-[1px] border-[#909090] rounded-[5px] md:p-[20px] p-[15px] bg-no-repeat bg-cover`}
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {data && (
        <div className="flex justify-between items-center main-hub-data lg:gap-[20px] gap-[15px] md:mb-[40px] mb-[20px]">
          <span className="bg-[#D2C7FF] px-[15px] py-[6px] text-[#292929] text-[12px] leading-[110%] font-normal rounded-[5px]">
            {data}
          </span>
          <p className="text-[10px] text-[#909090] font-normal leading-[110%] uppercase ">
            {nice}
          </p>
        </div>
      )}
      <div className={`text-left flex flex-col justify-between main-hub-text-item`}>
        {title && (
          <Link href={`/articles/${slug}`}>
            <h2 className="main-hub-title text-[#292929] font-semibold text-[16px] leading-[110%] uppercase">{title}</h2>
          </Link>
        )}
        {text && (
          <p className="text-[14px] text-[#909090] font-normal leading-[110%] main-hub-text">
            {text}
          </p>
        )}
      </div>

      {tag && (
        <span className="main-hub-tag block p-[7px] text-[14px] leading-[110%] font-normal border-[1px] w-fit rounded-[5px]">
          {tag}
        </span>
      )}
    </div>
  );
}
