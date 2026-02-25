"use client";
import Link from "next/link";
import Image from "next/image";
import { Social } from "../components/elements/social";
import { socialInfo } from "../data/socialInfo";
import { Contact } from "../components/elements/contact-item";
import { contactInfo } from "../data/contactInfo";

function ContactFooter() {
  interface SocialInfoType {
    id: number;
    url: string;
    icon: string;
  }

  interface ContactInfoType {
    id: number;
    title: string;
    text: string;
    url: string;
  }

  return (
    <footer className="main-container relative z-[1]">
      <div className="bg-[#261141] rounded-[10px] mt-[184px]">
        <div className="max-w-[1200px] lg:mx-[100px] mx-[20px] mt-[-77px] lg:grid lg:grid-cols-[0.8fr_1fr] flex flex-col-reverse lg:gap-0 gap-[40px] py-[60px]">
          <div className="mx-auto lg:ml-[0]">
            <Image
              src="/logo-white.svg"
              width={1200}
              height={1200}
              alt="Logo"
              quality={100}
              className="lg:h-[36px] h-[26px] w-auto lg:mb-[37px] mb-[25px]"
            />
            <div className="flex gap-5 items-center lg:justify-start justify-center">
              {socialInfo.map((social: SocialInfoType) => (
                <Social key={social.id} url={social.url} image={social.icon} />
              ))}
            </div>
          </div>
          <div className="flex xl:gap-[142px] md:gap-[80px] gap-[20px] lg:justify-start justify-center">
            {contactInfo.map((contact: ContactInfoType) => (
              <Contact
                key={contact.id}
                title={contact.title}
                text={contact.text}
                url={contact.url}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex lg:justify-between lg:pt-[30px] lg:pb-[35px] pb-[25px] pt-5 lg:flex-row flex-col lg:gap-0 gap-[15px] justify-center lg:text-left text-center">
        <p className="text-[#292929] text-[14px] font-normal leading-[110%]">
          Copyright © 2014-2023. NICE Global. All Rights Reserved.
        </p>
        <div className="flex items-center lg:justify-normal justify-center">
          <Link
            href="/policy"
            className="text-[#292929] text-[14px] font-normal leading-[110%]"
          >
            Privacy Policy
          </Link>
          <p className="mx-[5px] w-fit block">|</p>
          <Link
            href="/terms"
            className="text-[#292929] text-[14px] font-normal leading-[110%]"
          >
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default ContactFooter;
