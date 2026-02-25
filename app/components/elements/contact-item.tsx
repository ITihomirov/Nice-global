interface ContactProps {
  url: string;
  text: string;
  title: string;
}

export function Contact({ title, text, url }: ContactProps) {
  return (
    <div className="pl-[10px] border-l-[1px] border-[#EEE] ">
      <p className="block mb-[30px] lg:text-[16px] text-[14px] text-[#EEE] font-normal uppercase leading-[110%]">
        {title}
      </p>
      {url ? (
        <a
          href={url}
          className="block lg:text-[14px] text-[12px] text-[#EEE] font-semibold uppercase leading-[110%] md:max-w-[200px] max-w-[130px]"
        >
          {text}
        </a>
      ) : (
        <span className="block lg:text-[14px] text-[12px] text-[#EEE] font-semibold uppercase leading-[110%] md:max-w-[250px] max-w-[130px]">
          {text}
          
        </span>
      )}
    </div>
  );
}
