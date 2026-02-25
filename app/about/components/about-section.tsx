import Image from "next/image";

interface AboutProps {
  id: number;
  firstText: string;
  secondText: string;
  lastText: string;
  icon: string;
  title: string;
  mainImage: string;
  reverseOrder?: boolean;
}

export default function AboutSection({
  firstText,
  secondText,
  lastText,
  icon,
  title,
  mainImage,
  reverseOrder,
}: AboutProps) {
  return (
    <div className={`about-section md:mb-[180px] mb-[80px] grid ${reverseOrder ? 'lg:grid-cols-[1fr_0.9fr]' : 'lg:grid-cols-[0.9fr_1fr]'} grid-cols-1 xl:gap-[90px] lg:gap-[50px] gap-[20px]`}>
      {reverseOrder ? (
        <>
          <div className={`image-item`} style={{ order: reverseOrder ? 1 : 2 }}>
            <Image
              src={mainImage}
              width={1200}
              height={1200}
              alt="About image"
              quality={100}
              className="object-cover w-full h-full rounded-[5px] "
            />
          </div>
          <div className={`text-item text-left`} style={{ order: reverseOrder ? 2 : 1 }}>
            <Image
              src={icon}
              width={100}
              height={100}
              alt="Icon"
              quality={100}
              className="object-cover md:w-[55px] md:h-[55px] h-[40px] w-[40px]"
            />
            <h2 className="section-title md:mb-[40px] md:mt-[20px] mb-[30px] mt-[15px]">
              {title}
            </h2>
            {firstText && (
              <p className="md:text-[16px] text-[14px] text-[#909090] font-normal leading-[110%] md:mb-[25px] mb-[15px] last:mb-0 ">
                {firstText}
              </p>
            )}
            {secondText && (
              <p className="md:text-[16px] text-[14px] text-[#909090] font-normal leading-[110%] md:mb-[25px] mb-[15px] last:mb-0 ">
                {secondText}
              </p>
            )}
            {lastText && (
              <p className="md:text-[16px] text-[14px] text-[#909090] font-normal leading-[110%] md:mb-[25px] mb-[15px] last:mb-0 ">
                {lastText}
              </p>
            )}
          </div>
        </>
      ) : (
        <>
          <div className={`text-item text-left`} style={{ order: reverseOrder ? 2 : 1 }}>
            <Image
              src={icon}
              width={100}
              height={100}
              alt="Icon"
              quality={100}
              className="object-cover md:w-[55px] md:h-[55px] h-[40px] w-[40px]"
            />
            <h2 className="section-title md:mb-[40px] md:mt-[20px] mb-[30px] mt-[15px] ">
              {title}
            </h2>
            {firstText && (
              <p className="md:text-[16px] text-[14px] text-[#909090] font-normal leading-[110%] md:mb-[25px] mb-[15px] last:mb-0 ">
                {firstText}
              </p>
            )}
            {secondText && (
              <p className="md:text-[16px] text-[14px] text-[#909090] font-normal leading-[110%] md:mb-[25px] mb-[15px] last:mb-0 ">
                {secondText}
              </p>
            )}
            {lastText && (
              <p className="md:text-[16px] text-[14px] text-[#909090] font-normal leading-[110%] md:mb-[25px] mb-[15px] last:mb-0 ">
                {lastText}
              </p>
            )}
          </div>
          <div className={`image-item`} style={{ order: reverseOrder ? 1 : 2 }}>
            <Image
              src={mainImage}
              width={1200}
              height={1200}
              alt="About image"
              quality={100}
              className="object-cover w-full h-full rounded-[5px] "
            />
          </div>
        </>
      )}
    </div>
  );
}
