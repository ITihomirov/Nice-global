"use client"
import { LocationItem } from "../elements/location-item";
import { locationInfo } from "../../data/locationInfo";
import { useGlobalState } from "@/app/hooks/location-state";

export default function OurLocations() {
  const { globalState, setGlobalState } = useGlobalState();

  interface locationInfoType {
    id: number;
    url: string;
    number: string;
    image: string;
    country: string;
  }
  return (
    <section className="locations-section flex items-center lg:flex-row flex-col pt-[20px] border-t-[#BFBFBF] border-t-[1px] xl:gap-[182px] lg:gap-[50px] md:gap-[50px] gap-[30px] lg:mb-[180px] mb-[80px]">
      <div className="max-w-[565px]">
        <p className="text-[#292929] md:text-[24px] text-[20px] leading-[110%] uppercase font-normal">
          our locations
        </p>
        <p className="gray-text max-w-[528px] lg:mt-[40px] lg:mb-[30px] mt-[30px] mb-[20px]">
          Jamaica offers a prime nearshore location with a well-educated
          English-speaking workforce, making it a stellar choice for
          customer-centric outsourcing.
        </p>
        <p className="gray-text max-w-[528px]">
          The Philippines, with its vast pool of dedicated professionals and
          strong affinity for Western culture, stands out as a top offshore
          destination for businesses seeking quality at competitive costs.
        </p>
      </div>
      <div className="flex gap-[27px] items-center lg:flex-row flex-col md:w-fit w-full ">
        {locationInfo.map((location: locationInfoType) => (
          <LocationItem
            onClick={() => setGlobalState(location.id)}
            id={location.id}
            key={location.id}
            url={location.url}
            number={location.number}
            image={location.image}
            country={location.country}
          />
        ))}
      </div>
    </section>
  );
}
