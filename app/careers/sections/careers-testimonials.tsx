import { TestimonialItem } from "../../components/elements/testimonials-item";
import { careersTestimonialsInfo } from "../data/careersTestimonialsInfo";

interface testimonialsPropsType {
  id: number;
  name: string;
  text: string;
  image: string;
}

export default function CareersTestimonials() {

  return (
    <div className="testimonials-section md:mb-[180px] mb-[100px] testimonial-bg rounded-bl-[30px] rounded-br-[30px]">
      <h2 className="section-title text-center mb-[40px]">EMPLOYEE testimonials</h2>
      
        <div className="w-full grid lg:grid-cols-3 grid-cols-1 gap-[40px] items-center pb-[50px] px-[30px]">
        {careersTestimonialsInfo.map((testimonial: testimonialsPropsType) => (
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
  );
}
