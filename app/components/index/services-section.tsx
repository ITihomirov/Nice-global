import Button from "../elements/button";
import ServicesSwiper from "../elements/services-swiper";

export default function Services() {
  return (
    <div className="services-section">
      <div className="flex justify-between items-center">
        <h2 className="section-title">services</h2>
        <Button url="/services" text="Our Services" />
      </div>
      <div className="w-full services-swiper">
       <ServicesSwiper/>
      </div>
    </div>
  );
}
