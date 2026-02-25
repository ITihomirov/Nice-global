import Image from "next/image";
import { FC, ReactElement } from "react";

interface ButtonProps {
  text: string;
  additionalClass?: string; 
  onClick?: () => void;
  url?: string;
}

const Button: FC<ButtonProps> = ({ url, text, additionalClass = "", onClick }): ReactElement => {
  return (
    <a target="_blank" className={`main-button ${additionalClass}`} href={url} onClick={onClick}>
      {text}
      <Image src="/arrow-right.svg" width={100} height={100} alt="Arrow" className={`transition-all h-[15px] w-[15px]`} />
    </a>
  )
}

export default Button;
