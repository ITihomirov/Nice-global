import Button from "../elements/button";
import Image from "next/image";

export default function PciCompliance() {
  return (
    <div className="compliance-section grid lg:grid-cols-[0.3fr_1fr_0.3fr] grid-cols-1 md:gap-[40px] gap-[30px] md:mb-[180px] mb-[80px]">
      <Image
        src="/home/blue-logo.svg"
        width={500}
        height={500}
        alt="Logo"
        className="object-contain md:w-[103px] md:h-[103px] h-[80px] w-[80px] mx-auto lg:mr-auto lg:ml-[0]"
      />
      <div className="text-center">
        <h2 className="section-title text-center">pci compliant certified</h2>
        <p className="text-[#292929] md:text-[18px] text-[16px] font-normal leading-[110%] max-w-[750px] mx-auto md:mt-[40px] mt-[30px] lg:px-[20px]">
          At NICE Global, safeguarding your data isn`t just a priority—it`s a
          promise. We are proud to be a PCI DSS compliant Service Provider,
          ensuring the highest standards of data security and payment
          processing. Beyond compliance, we emphasize the significance of ethics
          and offer continuous education to our team. With NICE Global, your
          data is in trusted, expert hands.
        </p>
      </div>
      <Button text="our compliance" url="/about" additionalClass="uppercase lg:ml-auto lg:mr-[0] mx-auto" />
    </div>
  );
}
