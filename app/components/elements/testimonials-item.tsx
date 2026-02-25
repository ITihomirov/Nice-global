import Image from "next/image";

interface testimonialProps {
  id: number;
  name: string;
  text: string;
  image: string;
}

export function TestimonialItem({ name, text, image }: testimonialProps) {
  return (
    <div className="rounded-[10px] md:p-[40px] p-[20px] testimonial-item h-full flex flex-col justify-between">
      <p className="text-[#EEE] md:text-[18px] text-[16px] font-normal leading-[110%] italic md:mb-[60px]  text-left">
        {text}
      </p>
      <div className="flex items-center gap-[14px] mt-[30px] md:mt-[0px]">
        <Image
          src={image}
          alt="Testimonial icon"
          width={100}
          height={100}
          className="md:h-[36px] md:w-[36px] w-[30px] h-[30px]"
        />
        <span className=" text-[14px] text-[#EEE] leading-[110%] font-semibold text-left last:max-w-[236px]">
          {name}
        </span>
      </div>
    </div>
  );
}
