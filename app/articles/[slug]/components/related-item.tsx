import Link from "next/link";
import React from "react";
import Image from "next/image";

interface RelatedProps {
  id: number;
  data: string;
  nice: string;
  title: string;
  tag: string;
  bgImage: string;
  hubType: string;
  slug: string;
}

export default function RelatedItem({
  slug,
  data,
  nice,
  title,
  tag,
  bgImage,
}: RelatedProps) {
  return (
    <div className="related-item md:first:border-r-[1px] border-[#BFBFBF] border-t-[1px] md:pt-[10px] md:first:pr-[10px] md:last:pl-[10px] md:pl-0 md:pr-0 py-[10px]">
      <div className="mb-[15px]">
        <Link href={`/articles/${slug}`}>
          <Image
            src={bgImage}
            alt="Related image"
            width={1200}
            height={1200}
            className="w-full md:h-[320px] h-[250px] rounded-[10px] object-cover"
          />
        </Link>
      </div>
      <div>
        <div
          className={`flex justify-between items-start mb-[20px] gap-[20px]`}
        >
          {title && (
            <Link href={`/articles/${slug}`}>
              <h2 className=" text-[#292929] font-semibold md:text-[18px] text-[16px] leading-[110%] uppercase max-w-[392px]">
                {title}
              </h2>
            </Link>
          )}
          {nice && (
            <p className="text-[10px] text-[#292929] font-normal leading-[110%] uppercase">
              {nice}
            </p>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="bg-[#D2C7FF] px-[15px] py-[6px] text-[#292929] text-[12px] leading-[110%] font-normal rounded-[5px]">
            {data}
          </span>
          {tag && (
            <span className="block text-[14px] p-[7px] leading-[110%] font-normal border-[1px] border-[#292929] w-fit rounded-[5px]">
              {tag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
