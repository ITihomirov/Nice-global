import Image from "next/image";

interface LogoProps {
  id: number;
  image: string;
}

export function LogoItem({ image }: LogoProps) {
  return (
    <div className="w-fit hero-logo-item">
      <Image
        src={image}
        alt="Logo"
        width={500}
        height={500}
        quality={100}
        className="max-h-[85px] max-w-[220px] object-contain w-fit"
      />
    </div>
  );
}
