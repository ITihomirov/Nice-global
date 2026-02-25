import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";
import React, { useState } from "react";
import PopupSucssess from "../../components/elements/popup-sucssess";
import { ContactPageItem } from "../components/list-item";
import { contactPageInfo } from "../data/contactPageInfo";
import { CheckboxFormInfo } from "../data/checkboxFormInfo";
import { CheckboxItem } from "../components/checkbox-item";

export default function ContactSection() {
  interface ContactInfoType {
    id: number;
    text: string;
  }

  interface CheckboxProps {
    id: number;
    text_id: string;
    name_text: string;
    label: string;
  }

  const onChange = () => {};
  const [showPopup, setShowPopup] = useState(false);
  return (
    <div className="contact-section relative md:pb-[180px] pb-[100px] lg:mt-[-96px] mt-[-86px] ">
      <PopupSucssess showPopup={showPopup} setShowPopup={setShowPopup} />
 
      <div className="main-container ">
        <div className="lg:grid lg:grid-cols-[1fr_0.8fr] flex flex-col lg:gap-[140px] gap-[50px] lg:pt-[186px] pt-[100px] contact-wrapper">
          <div className="inset-0 relative z-[2]">
            <h2 className="text-[#fff] lg:text-[30px] leading-[110%] uppercase font-bold max-w-[690px]">
              Jamaica BPO Services: Benefit from our Leadership Team's Combined
              30 Years of Outsourcing Expertise
            </h2>
            <p className="lg:text-[20px] text-[18px] text-[#fff] font-medium leading-[110%] uppercase lg:my-[40px] my-[20px] block">
              Book your personalized consultation now.
            </p>
            <p className="text-[18px] text-[#fff] font-medium">
              Jamaica, with its competitive labor rates offering savings of
              50%-65% compared to the US, boasts a workforce fluent in English,
              well-educated individuals, and a strategic location near the US.
              The island's vibrant culture resonates effortlessly with global
              standards, and its solid infrastructure positions it as a leading
              BPO destination in the Caribbean. With the collective experience
              of our leadership team spanning 30 years in outsourcing, we
              provide unmatched insights to help organizations refine roles
              across the board, from back-office functions to sales and
              technical support. This expertise empowers businesses to grow,
              innovate, and strategize effectively across various sectors.
            </p>
            <div className="max-w-[690px] ml-0">
              <span className="text-[#292929] lg:text-[22px] text-[20px] font-semibold leading-[110%] uppercase lg:mt-[60px] lg:mb-[40px] mt-[30px] mb-[30px] block">
                What we'll cover:
              </span>
              <div className="flex flex-col lg:gap-[25px] gap-5">
                {contactPageInfo.map((contactItem: ContactInfoType) => (
                  <ContactPageItem
                    id={contactItem.id}
                    key={contactItem.id}
                    text={contactItem.text}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="md:w-[550px] mx-auto h-fit text-center relative z-[2] contact-form-wrapper rounded-[15px] bg-[#fff] lg:mr-0 lg:ml-auto py-[30px]">
            <h3 className="text-center text-[#292929] lg:text-[20px] text-[18px] font-semibold leading-[110%] uppercase lg:mb-[40px] mb-[30px] px-[20px]">
              Schedule your free consultation
            </h3>
            <form
              className={`grid grid-cols-2 gap-[15px] h-fit lg:px-[40px] px-[20px]`}
            >
              <input
                type="text"
                placeholder="First name"
                name="sender_first_name"
                className="text-[14px] h-[42px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px]"
                required
              />

              <input
                type="text"
                placeholder="Last name"
                name="sender_last_name"
                className="text-[14px] h-[42px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px]"
                required
              />

              <input
                type="email"
                name="sender_email"
                placeholder="Email"
                className="text-[14px] h-[42px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px]"
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                name="sender_phone"
                className="text-[14px] h-[42px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px]"
                required
              />
              <input
                type="text"
                placeholder="Company Name"
                name="sender_company_name"
                className="text-[14px] h-[42px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px]"
                required
              />
              <input
                type="text"
                placeholder="Job Title"
                name="sender_job"
                className="text-[14px] h-[42px] placeholder:text-[#909090] col-span-2 md:col-span-1 placeholder:text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px]"
                required
              />

              <div className="col-span-2">
                <h3 className="text-[#909090] text-[12px] font-semibold leading-[110%] text-left ml-0 mr-auto mb-[10px] mt-[16px] max-w-[431px]">
                  WHAT BEST DESCRIBES YOUR LEVEL OF INTEREST IN OUTSOURCING?*
                </h3>
                <select
                  id="contact_subject"
                  className="contact-subject w-full text-[14px] h-[42px] text-[#909090] placeholder:text-[14px] leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px]"
                  name="contact_subject"
                  required
                >
                  <option value="option">Option 1</option>
                  <option value="option">Option 2</option>
                  <option value="option">Option 3</option>
                </select>
              </div>
              <div className="col-span-2">
                <h3 className="text-[#909090] text-[12px] font-semibold leading-[110%] text-left ml-0 mr-auto mb-[20px] mt-[16px] max-w-[431px]">
                  WHAT FUNCTIONS ARE YOU CONSIDERING TO OUTSOUCE? SELECT ALL
                  THAT APPLY?*
                </h3>
                <div className="grid grid-cols-2 lg:gap-x-[80px] gap-x-[15px] gap-y-[10px] radio-wrapper">
                  {CheckboxFormInfo.map((checkbox: CheckboxProps) => (
                    <CheckboxItem
                      id={checkbox.id}
                      key={checkbox.id}
                      text_id={checkbox.text_id}
                      label={checkbox.label}
                      name_text={checkbox.name_text}
                    />
                  ))}
                </div>
              </div>

              <textarea
                placeholder="Additional Comments"
                name="message"
                className="mt-[20px] textarea min-h-[100px] placeholder:text-[#909090] col-span-2 placeholder:text-[14px] text-[14px] placeholder:leading-[110%] placeholder:font-normal border-[1px] border-[#BFBFBF] rounded-[5px] px-[14.5px] py-[14px]"
              />

              <div className="agree-item flex items-center lg:gap-[20px] gap-[10px] col-span-2">
                <input
                  id="agree"
                  type="checkbox"
                  className="radio-input opacity-0 cursor-pointer"
                  name="contact_agree"
                  required
                />
                <div className="radio-input-circle w-[20px] h-[20px] rounded-full border border-[#5D5BCF] cursor-pointer"></div>
                <label
                  htmlFor="agree"
                  className="text-[#909090] lg:text-[14px] text-[12px] font-normal leading-[110%] cursor-pointer text-left agree-label"
                >
                  I agree to receive other communications from NICEGLOBAL.*
                </label>
              </div>

              <ReCAPTCHA
                sitekey="6LfsbLgnAAAAANF9eQ-hRxvs53Th10-XF5iuAXEi"
                onChange={onChange}
                className="mt-[15px] col-span-2"
              />
              <button
                type="submit"
                className="mt-[15px] contact-submit-button col-span-2 w-full h-fit uppercase bg-[#F3F3F3] justify-center text-[#292929] text-[14px] leading-[110%] font-normal flex gap-[15px] items-center rounded-[5px] px-[15px] py-[15px] ml-auto mr-0"
                onClick={() => setShowPopup(true)}
              >
                SCHEDULE CONSULTATION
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
        </div>
      </div>
    </div>
  );
}
