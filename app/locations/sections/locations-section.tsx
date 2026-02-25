"use client";
import Image from "next/image";
import LocationsSpoiler from "../components/locations-main-item";
import { locationsMainInfo } from "../data/locationsMainInfo";
import { useGlobalState } from "@/app/hooks/location-state";


function LocationsSection() {
  const { globalState, setGlobalState } = useGlobalState();

  return (
    <div className="location-main-hero md:mb-[180px] mt-[30px] mb-[80px]">
      <div className="text-left">
        <Image
          src="/locations/locations-hero.png"
          width={1200}
          height={1200}
          alt="Hero image"
          quality={100}
          className="object-contain w-full h-auto"
        />
        <h2 className="xl:text-[80px] lg:text-[50px] text-[35px] text-[#292929] leading-[110%] font-semibold md:mb-[100px] mb-[50px] uppercase mt-[20px]">
          our locations
        </h2>
      </div>
      <div>
        {locationsMainInfo.map((locationItem) => (
          <LocationsSpoiler
            key={locationItem.id}
            id={locationItem.id}
            image={locationItem.image}
            mainImage={locationItem.mainImage}
            title={locationItem.title}
            text={locationItem.text}
          />
        ))}
      </div>
    </div>
  );
}

export default LocationsSection;
