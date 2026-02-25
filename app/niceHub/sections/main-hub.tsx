"use client";
import React, { useState } from "react";
import MainHubItem from "../components/main-hub-item";
import { mainHubInfo } from "../data/mainHubInfo";

export default function MainHub() {
  const uniqueTags = Array.from(
    new Set(mainHubInfo.map((item) => item.tag))
  ).filter((tag) => tag.trim() !== "");

  const [activeTag, setActiveTag] = useState("All");
  const [displayCount, setDisplayCount] = useState(8);
  const filteredInfo =
    activeTag === "All"
      ? mainHubInfo
      : mainHubInfo.filter((item) => item.tag === activeTag);

  return (
    <div className="main-hub md:mb-[180px] mb-[100px]">
      <div className="main-hub-nav rounded-bl-[20px] rounded-br-[20px] bg-[#292929] md:mb-[100px] mb-[80px] bg-cover">
        <div className="main-container">
          <h1 className="text-[#EEE] lg:text-[80px] md:text-[50px] text-[35px] font-semibold leading-[110%] uppercase md:pt-[90px] md:pb-[60px] pt-[60px] pb-[30px]">
            nice hub
          </h1>
          <div className="border-t-[1px] border-[#BFBFBF] md:grid md:grid-cols-2 flex flex-col-reverse items-center">
            <div className="flex items-center gap-[15px]  md:border-t-[0px] border-t-[1px] border-[#BFBFBF] flex-wrap lg:py-[40px] py-[20px] pr-[20px] w-full ">
              <button
                className={`filter p-[7px] text-[#EEE] text-[14px] font-normal leading-[110%] rounded-[5px] border-[1px] border-[#EEE] hover:uppercase hover:border-[#5D5BCF] hover:bg-[#5D5BCF] active:uppercase active::border-[#5D5BCF] active:bg-[#5D5BCF] ${
                  activeTag === "All" ? "active" : ""
                }`}
                onClick={() => setActiveTag("All")}
              >
                All
              </button>
              {uniqueTags.map((tag) => (
                <button
                  key={tag}
                  className={`filter p-[7px] text-[#EEE] text-[14px] font-normal leading-[110%] rounded-[5px] border-[1px] border-[#EEE] hover:uppercase hover:border-[#5D5BCF] hover:bg-[#5D5BCF] active:uppercase active:border-[#5D5BCF] active:bg-[#5D5BCF] ${
                    activeTag === tag ? "active" : ""
                  }`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
           
            <div className="md:pl-[20px] py-[20px]  md:border-l-[1px] md:border-[#EEE]">
              <p className="text-[#BFBFBF] text-[14px] font-normal leading-[110%] md:mr-0 md:ml-auto block md:max-w-[535px]">
                Stay at the forefront of Business Process Outsourcing with NICE
                Global's blog and news. Uncover the newest trends, gain insights
                from our experts, and keep informed on industry developments.
                Whether you're well-versed in BPO or just starting out, our
                content is tailored to enrich your understanding and drive your
                success.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 main-container">
        {filteredInfo.slice(0, displayCount).map((mainHub) => (
          <MainHubItem
            slug={mainHub.slug}
            key={mainHub.id}
            id={mainHub.id}
            data={mainHub.data}
            nice={mainHub.nice}
            title={mainHub.title}
            text={mainHub.text}
            tag={mainHub.tag}
            bgImage={mainHub.bgImage}
            hubType={mainHub.hubType}
          />
        ))}
      </div>
      {filteredInfo.length > displayCount && (
        <button
          onClick={() => setDisplayCount(filteredInfo.length)}
          className="text-[#292929] text-[14px] uppercase leading-[110%] block md:mt-[78px] mx-auto mt-[40px] font-normal text-center relative show-more"
        >
          Show More
        </button>
      )}
    </div>
  );
}
