"use client";
import Link from "next/link";

interface locationProps {
  id: number;
  url: string;
  number: string;
  image: string;
  country: string;
  onClick: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
}

export function LocationItem({ url, number, image, country, id, onClick }: locationProps) {
  return (
    <>
      <Link
      className="flex justify-center items-end relative transition-all md:h-[233px] h-[180px] w-full "
      href={`${url}?spoiler=${id}`}
    >
      <div onClick={onClick} className="w-full">
        <p className="block lg:text-[18px] text-[16px] text-[#5D5BCF] font-normal leading-[110%] absolute left-0 top-0">
          {number}
        </p>
        <div className="transition-all location-card-wrapper w-full">
          <div
            style={{ backgroundImage: `url(${image})` }}
            className="md:h-[168px] md:w-[335px] h-[150px] flex items-center justify-center rounded-[5px] location-card w-full mx-auto"
          >
            <h3 className="text-[#909090] text-[28px] font-medium leading-[110%] transition-all z-[3]">
              {country}
            </h3>
          </div>
        </div>
      </div>
    </Link>
    </>
  );
}
