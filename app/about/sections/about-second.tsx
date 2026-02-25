import Image from "next/image";

export default function Second() {
  return (
    <div className="second-section md:mb-[180px] mb-[80px] lg:grid lg:grid-cols-[1fr_0.85fr] flex flex-col-reverse xl:gap-[74px] gap-[30px] items-center">
        <Image
          src="/about/about-second.png"
          width={1200}
          height={1200}
          alt="Second image"
          quality={100}
          className="object-contain w-full lg:max-h-[700px] h-full"
        />
      <div className="text-left pr-[20px] md:pr-0">
        <p className="text-[16px] text-[#909090] font-normal leading-[110%]">
          But we`re not just any service provider. To us, every client is a
          partner. Every challenge, an opportunity. Our mission? To walk beside
          you on your journey toward progress, offering solutions tailored to
          your unique business needs. We pride ourselves on our ability to
          foster customer loyalty, streamline operational costs, and amplify
          revenue growth.
        </p>
        <p className="text-[16px] text-[#909090] font-normal leading-[110%] md:mt-[30px] md:mb-[60px] mt-[20px] mb-[40px]">
          Our comprehensive suite of turnkey services is meticulously designed
          to address the multi-faceted demands of today`s dynamic business
          environment. With NICE Global by your side, you`re not just aiming for
          success; you`re setting the gold standard for it.
        </p>
        <h2 className="lg:text-[28px] text-[24px] text-[#292929] leading-[110%] font-semibold uppercase max-w-[553px] ml-0 mr-auto">
          So, dive in. <span className="text-[#5D5BCF]">Together</span>, let`s
          chart a course towards a{" "}
          <span className="text-[#5D5BCF]">brighter, more prosperous</span>{" "}
          business future.
        </h2>
      </div>
    </div>
  );
}
