import Button from "@/app/components/elements/button";

export default function ApplySection() {
  return (
    <div className="apply-section relative bg-[url('/careers/apply-bg.png')] bg-cover bg-center md:mb-[180px] mb-[100px] md:border-[5px] border-[3px] border-[#D2C7FF] rounded-[30px]">
      <div className="absolute inset-0 apply-gardient rounded-[30px]"></div>

      <div className="relative max-w-[450px] mx-auto md:py-[105px] py-[70px] text-center">
        <h2 className="text-[#EEE] md:text-[30px] text-[24px] font-semibold leading-[110%] uppercase">
          APPLY
        </h2>
        <p className="md:text-[18px] text-[#EEE] md:mt-[40px] mt-[30px] md:mb-[45px] mb-[35px] text-[16px] font-normal leading-[110%]">
          Take the next step and excel in your career with a challenging-yet-friendly work environment. Certified training programs develop lifelong skills. Start your NICE career today!
        </p>
        <Button text="FULL OUT AN APPLICATION" additionalClass="apply-button mx-auto text-[14px]" url="https://www.caribbeanjobs.com/NICE-Global-Jobs-2941.aspx" />
      </div>
    </div>
  );
}
