"use client";
import ReCAPTCHA from "react-google-recaptcha";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from 'react';
import { Social } from "../components/elements/social";
import { socialInfo } from "../data/socialInfo";
import { Contact } from "../components/elements/contact-item";
import { contactInfo } from "../data/contactInfo";
import PopupSucssess from "../components/elements/popup-sucssess";

function Footer() {
  const onChange = () => {

  }
  const [showPopup, setShowPopup] = useState(false);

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
    <footer className="main-container relative">
      <PopupSucssess showPopup={showPopup} setShowPopup={setShowPopup} />
      <h2 className="mb-[177px] text-center md:text-[30px] text-[24px] font-semibold text-[#292929] leading-[110%] uppercase" id="contact">
        Contact Us
      </h2>
      <div className="bg-[#261141] rounded-[10px]">
        <div className="max-w-[1200px] lg:mx-[100px] mx-[20px] grid md:grid-cols-[0.9fr_1fr] bg-[#fff] main-form rounded-[10px] overflow-hidden translate-y-[-137px]">
          <Image
            src="/form-image.png"
            width={1200}
            height={1200}
            alt="Form image"
            quality={100}
            className="h-full w-full object-cover"
          />
          <form
            className={`grid grid-cols-2 gap-[15px] h-fit lg:p-[40px] p-[20px]`}
          >
            <input
              type="text"
              placeholder="First name"
              name="sender_first_name"
              className="text-[14px] h-[47px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[16px]"
              required
            />

            <input
              type="text"
              placeholder="Last name"
              name="sender_last_name"
              className="text-[14px] h-[47px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[16px]"
              required
            />

            <input
              type="tel"
              name="sender_tel"
              placeholder="Email"
              className="text-[14px] h-[47px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[16px]"
              required
            />

            <input
              type="email"
              placeholder="Phone"
              name="sender_email"
              className="text-[14px] h-[47px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[16px]"
              required
            />
            <textarea
              placeholder="How did you hear about us?"
              name="message"
              className="textarea min-h-[100px] placeholder:text-[#909090] col-span-2 placeholder:text-[14px] text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[16px] py-[16px]"
              required
            />
            <ReCAPTCHA
              sitekey="6LfsbLgnAAAAANF9eQ-hRxvs53Th10-XF5iuAXEi"
              onChange={onChange}
              className="max-w-[300px] mt-[15px]"
            />
            <button
              type="submit"
              className="mt-[15px] submit-button w-fit h-fit uppercase bg-[#F3F3F3] text-[#292929] text-[14px] leading-[110%] font-normal flex gap-[15px] items-center rounded-[5px] px-[15px] py-[15px] ml-auto mr-0"
              onClick={() => setShowPopup(true)}
            >
              Submit
              <Image
                src="/arrow-right.svg"
                width={1200}
                height={1200}
                alt="Arrow"
                quality={100}
                className="h-[15px] w-[15px]"
              />
            </button>
           
          </form>
        </div>
        <div className="max-w-[1200px] lg:mx-[100px] mx-[20px] mt-[-77px] lg:grid lg:grid-cols-[0.8fr_1fr] flex flex-col-reverse lg:gap-0 gap-[40px] pb-[60px]">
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

export default Footer;
