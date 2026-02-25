import Image from "next/image";
import { careersBenefitsInfo } from '../data/careersBenefitsInfo';
import { BelieMainfItem } from "../components/belief-item";

export default function CareersBenefits() {
    interface beliefInfoType {
        id: number;
        image: string;
        text: string;
      }
  return (
    <div className="careers-benefits md:mb-[190px] mb-[100px]">
      <h2 className="section-title md:mb-[40px] mb-[30px]">
        Employee Benefits
      </h2>
      <div className="grid lg:grid-cols-[0.95fr_1fr] lg:gap-[73px] gap-[40px]">
        <div className="flex items-start xl:gap-[17px] gap-[30px] flex-col xl:flex-row">
          <Image
            src="/careers/benefits-section.png"
            width={500}
            height={500}
            alt="Benefits image"
            quality={100}
            className={`w-full md:h-[340px] h-[250px] object-cover rounded-[10px]`}
          />
          <p className="block text-[#292929] lg:text-[18px] text-[16px] font-normal leading-[110%] xl:max-w-[285px] max-w-full text-left">
            Start a fulfilling career with NICE Global. At NICE, you’ll enjoy
            many perks, benefits, and growth advancement opportunities.
          </p>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-x-[11px] gap-y-[20px]">
        {careersBenefitsInfo.map((belief: beliefInfoType) => (
            <BelieMainfItem
                id={belief.id}
                key={belief.id}
                text={belief.text}
                image={belief.image}
            />
            ))}
        </div>
      </div>
    </div>
  );
}
