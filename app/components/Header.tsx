"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "./elements/button";

interface headerType {
  headerClass: string;
  logoUrl: string;
}

export default function Header({ headerClass, logoUrl }: headerType) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      localStorage.setItem('scrollTo', id);
      window.location.href = '/';
    }
  };

  useEffect(() => {
    const scrollToId = localStorage.getItem('scrollTo');
    if (scrollToId) {
      scrollToSection(scrollToId);
      localStorage.removeItem('scrollTo'); 
    }
  }, []);
  
  const [isMenuOpen, setMenuOpen] = useState(false);

  const openMenu = () => {
    document.documentElement.style.overflow = "hidden";
    setMenuOpen(true);
  };

  const closeMenu = () => {
    document.documentElement.style.overflow = "auto";
    setMenuOpen(false);
  };

  return (
    <header className={`${headerClass}`}>
      <div className="main-container flex justify-between py-[30px]">
        <div className={`flex header-gap`}>
          <div className={`flex justify-between items-center `}>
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
          <nav className={`lg:flex justify-between items-center z-[3] hidden`}>
            <ul className={`flex justify-between items-center header-ul-gap`}>
              <li>
                <Link
                  href="/services"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item menu-item-desktop`}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item menu-item-desktop`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item menu-item-desktop`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("industries");
                  }} 
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item menu-item-desktop`}
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/niceHub"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item menu-item-desktop`}
                >
                  Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item menu-item-desktop`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <nav
            className={`${`fixed top-0 right-[-100%] h-full w-full bg-[#fff] px-[24px] py-[60px] box-border ease-in-out duration-300 z-[999] overflow-x-scroll`} ${
              isMenuOpen ? `right-[0]` : ""
            }`}
          >
            <ul
              className={`flex justify-between items-start flex-col gap-[12px] mb-[20px]`}
            >
              <li>
                <Link
                  href="/services"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item`}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("industries");
                  }} 
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item`}
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/niceHub"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item`}
                >
                  Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`text-[#292929] font-normal text-[14px] leading-[110%] menu-item`}
                >
                  Contact
                </Link>
              </li>
            </ul>
            <Button text="Contact us" onClick={() => {
                  scrollToSection("contact");
                  closeMenu();
                }} />
          </nav>
        </div>
        <div className="items-center lg:flex hidden">
          <Link href="/">
            <Image
              src="/search.svg"
              width={1200}
              height={1200}
              alt="Search"
              quality={100}
              className={`w-[15px] h-[15px] mr-[15px] header-icon`}
            />
          </Link>
          <div className="flex items-center gap-[15px] border-l-[1px] border-[#AFAFAF] pl-[15px]">
            <Image
              src="/icon-call.svg"
              width={1200}
              height={1200}
              alt="Call"
              quality={100}
              className={`w-[30px] h-[30px] header-icon`}
            />
            <div className="">
              <p className="text-[#AFAFAF] text-[12px] uppercase leading-[110%] font-normal mb-[3px] call-text">
                Call Us Today!{" "}
              </p>
              <Link
                href="tel:561-257-0298"
                className={`font-semibold text-[#292929] text-[14px] leading-[110%] uppercase call-link`}
              >
                561-257-0298
              </Link>
            </div>
          </div>
        </div>
        <Button
          text="Contact us"
          additionalClass={`desktop-button`}
          onClick={() => scrollToSection("contact")}
        />
        <div className={`lg:hidden block relative z-[1000]`}>
          <Image
            src="/icon-burger.svg"
            alt="Open Menu"
            width={500}
            height={500}
            className={`h-[30px] w-[30px] header-icon`}
            onClick={openMenu}
            style={{ display: isMenuOpen ? "none" : "block" }}
          />
          <Image
            src="/icon-close.svg"
            alt="Close Menu"
            width={500}
            height={500}
            className={`h-[30px] w-[30px] `}
            onClick={closeMenu}
            style={{ display: isMenuOpen ? "block" : "none" }}
          />
        </div>
      </div>
    </header>
  );
}
