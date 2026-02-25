"use client";
import { TestimonialItem } from "../elements/testimonials-item";
import { testimonialsInfo } from "../../data/testimonialsInfo";

import Button from "../elements/button";

interface testimonialsPropsType {
  id: number;
  name: string;
  text: string;
  image: string;
}

export default function Testimonials() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div className="testimonials-section md:mb-[180px] mb-[80px]">
      <h2 className="section-title text-center">client testimonials</h2>
      <div className="text-center testimonial-bg rounded-[30px]">
        <p className="text-[#292929] md:text-[18px] text-[16px] font-normal leading-[110%] max-w-[749px] mx-auto mb-[25px] mt-[30px] px-[20px]">
          The voices of our satisfied clients echo the dedication, excellence,
          and passion we bring to every project. Dive into our customer
          testimonials and discover firsthand accounts of how NICE Global
          transforms businesses, fosters growth, and cultivates lasting
          partnerships. Their stories are our proudest achievements, and they
          paint a vivid picture of the value we offer.
        </p>
        <Button text="Contact us" additionalClass="black-main-button" onClick={() => scrollToSection("contact")} />
        <div className="w-full grid lg:grid-cols-3 grid-cols-1 gap-[40px] items-center pt-[60px] pb-[30px] px-[30px]">
        {testimonialsInfo.map((testimonial: testimonialsPropsType) => (
          <TestimonialItem
            key={testimonial.id}
            id={testimonial.id}
            name={testimonial.name}
            text={testimonial.text}
            image={testimonial.image}
          />
        ))}
      </div>
      </div>
    </div>
  );
}
