"use client";
import Link from "next/link";
import Image from "next/image";

interface headerType {
  headerClass: string;
  logoUrl: string;
}

export default function ContactHeader({ headerClass, logoUrl }: headerType) {
  return (
    <header className={`${headerClass}`}>
      <div className="main-container flex justify-between py-[30px] relative z-[3]">
        <Link href="/">
          <Image
            src={logoUrl}
            width={1200}
            height={1200}
            alt="Logo"
            quality={100}
            className={`lg:h-[36px] w-auto h-[26px]`}
          />
        </Link>
      </div>
    </header>
  );
}
