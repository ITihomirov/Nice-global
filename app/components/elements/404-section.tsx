import Button from "./button";
import Link from "next/link";
import Image from "next/image";

export default function NotFoundSection() {
  return (
    <div className="not-found-page">
      <div className="lg:pt-[186px] md:pt-[100px] pt-[80px] rounded-b-[20px] bg-[#292929] w-full md:mt-[-96px] mt-[-86px]">
        <h1 className="lg:text-[400px] md:text-[300px] text-[170px] font-medium leading-[110%] text-[#EEE] text-center lg:h-[360px] md:h-[265px] h-[150px]">
          404
        </h1>
      </div>
      <div className="max-w-[830px] px-[20px] mx-auto text-center mb-[180px] md:mt-[60px] mt-[40px]">
        <p className="lg:text-[53px] md:text-[40px] text-[30px] leading-[110%] font-bold text-[#292929]">
          Sorry, Page Not Found
        </p>
        <p className="lg:text-[20px] text-[18px] leading-[110%] font-bold text-[#292929] mt-[20px] mb-[40px]">
          The page you requested could not be found
        </p>
        <Link className={`main-button mx-auto`} href="/">
          BACK TO HOMEPAGE
          <Image
            src="/arrow-right.svg"
            width={100}
            height={100}
            alt="Arrow"
            className={`transition-all h-[15px] w-[15px]`}
          />
        </Link>
      </div>
    </div>
  );
}
