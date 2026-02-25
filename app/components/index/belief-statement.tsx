import { BeliefItem } from "../elements/belief-item";
import { beliefInfo } from "../../data/beliefInfo";
import Image from "next/image";

export default function BeliefStatement() {
  interface beliefInfoType {
    id: number;
    image: string;
    text: string;
  }
  return (
    <section className="belief-section lg:grid lg:grid-cols-[0.95fr_1fr] flex flex-col-reverse items-center md:gap-[54px] gap-[30px] lg:mb-[180px] mb-[80px]">
      <Image
        src="/home/belief-image.png"
        alt="Belief image"
        width={1200}
        height={1200}
        className="object-contain lg:h-[100%] lg:w-[100%] w-auto "
      />
      <div className="flex items-start flex-col">
        <h2 className="section-title">NICE Global Belief Statement</h2>
        <p className="gray-text md:mt-[40px] md:mb-[60px] mt-[30px] mb-[40px] max-w-[620px]">
          We firmly believe that the cornerstone of client success lies in
          fostering a vibrant culture and environment. When our employees
          flourish, it directly translates to delighted customers, ensuring
          consistent satisfaction for our clients.
        </p>
        <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-4 grid-cols-2 gap-x-[11px] gap-y-[20px] mx-auto w-full">
            {beliefInfo.map((belief: beliefInfoType) => (
            <BeliefItem
                id={belief.id}
                key={belief.id}
                text={belief.text}
                image={belief.image}
            />
            ))}
        </div>
      </div>
    </section>
  );
}
