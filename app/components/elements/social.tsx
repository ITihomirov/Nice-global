import Image from "next/image";
import Link from "next/link";

interface SocialProps {
  url: string;
  image: string;
}

export function Social({ url, image }: SocialProps) {
  return (
    <Link
      href={url}
      className={`text-[#292929] font-normal text-[14px] leading-[110%]`}
    >
      <Image
        src={image}
        alt="Social icon"
        width={20}
        height={20}
        className="h-[20px] w-[20px] social-icon"
      />
    </Link>
  );
}
