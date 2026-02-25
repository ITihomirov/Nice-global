"use client";
import ContactHeader from '../components/ContactHeader';
import ContactFooter from '../components/ContactFooter';
import ContactSection from '../contact/sections/contact-section';
import Affiliates from '../components/index/affiliates-setion';
import Image from "next/image";

export default function Contact() {
  return (
    <div className='contact-main-bg'>
    <ContactHeader logoUrl="/white-logo.svg" headerClass="contact-header" />
    <Image
        src="/contact-bg.jpg"
        width={2400}
        height={2400}
        alt="Background"
        quality={100}
        className={`h-full w-full object-cover absolute left-0 top-0 contact-bg`}
      />
        <ContactSection/>
        <Affiliates title="" />
    <ContactFooter />
  </div>
  )
}
