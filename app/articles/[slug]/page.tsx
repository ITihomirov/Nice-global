"use client";
import Image from "next/image";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import * as React from "react";
import { useState, useEffect } from "react";
import { mainHubInfo } from "../../niceHub/data/mainHubInfo";
import ShareButtons from "./components/share-buttons";
import RelatedArticles from "./sections/related-articles";
import YoutubeVideo from "../[slug]/components/YoutubeVideo";

function Article({ params }: any) {
  const [currentUrl, setCurrentUrl] = useState("");
  const { slug } = params;

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const filteredHubInfo = mainHubInfo.filter((article) => article.slug);
  const currentArticle = filteredHubInfo.find((a) => a.slug === slug);
  const currentArticleIndex = filteredHubInfo.findIndex(
    (article) => article.slug === slug
  );
  const prevArticle =
    currentArticleIndex > 0 ? filteredHubInfo[currentArticleIndex - 1] : null;
  const nextArticle =
    currentArticleIndex < filteredHubInfo.length - 1
      ? filteredHubInfo[currentArticleIndex + 1]
      : null;

  function extractVideoId(url: string): string | null {
    const match = url.match(
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?([\w\-]{11})/
    );
    return match ? match[1] : null;
  }

  //Select related article by id
  const displayIds = [4, 5];
  return (
    <>
      <Header logoUrl="/logo.svg" headerClass="white-header" />
      <div className="main-container">
        <div className="article md:mb-[180px] mb-[100px]">
          <div className="article-content">
            <div className="article-wrapper" >
              {mainHubInfo
                .filter((article) => article.slug)
                .map((article) =>
                  article.slug === slug && article.mainText ? (
                    <React.Fragment key={article.slug}>
                      <h1 className="mt-[30px] lg:text-[80px] md:text-[60px] text-[35px] font-semibold text-[#292929] leading-[110%] uppercase block border-[#292929] border-y-[2px] md:py-[60px] py-[30px] mb-[30px]">
                        {article.title}
                      </h1>
                      <div className="flex justify-between md:items-center gap-[30px] md:flex-row flex-col ">
                        <div className="flex lg:gap-[136px] md:gap-[50px] justify-between items-center gap-[20px]">
                          <span className="bg-[#D2C7FF] px-[15px] py-[6px] text-[#292929] md:text-[18px] text-[16px] leading-[110%] font-normal rounded-[5px]">
                            {article.data}
                          </span>
                          <span className="md:text-[16px] text-[14px] text-[#909090] font-normal leading-[110%] uppercase">
                            {article.nice}
                          </span>
                        </div>
                        <span className="block md:text-[18px] text-[16px] p-[7px] leading-[110%] font-normal border-[1px] border-[#292929] w-fit rounded-[5px]">
                          {article.tag}
                        </span>
                      </div>
                      {article.image && (
                        <Image
                          src={article.image}
                          alt={article.title}
                          width={2000}
                          height={2000}
                          quality={100}
                          className="md:h-[500px] h-[300px] w-[100%] rounded-[5px] object-cover object-position-center-top mt-[25px]"
                        />
                      )}
                      <div className="lg:grid lg:grid-cols-[0.4fr_1fr_0.4fr] flex flex-col-reverse md:gap-[30px]">
                        <ShareButtons
                          title={currentArticle?.title || ""}
                          url={currentUrl}
                        />
                        <div className={`max-w-[690px] mx-auto article-${article.id}`}>
                          <h1 className="text-[#292929] lg:text-[52px] md:text-[40px] text-[30px] font-medium leading-[110%] md:mt-[60px] mt-[40px] md:mb-[40px] mb-[20px]">
                            {article.title}
                          </h1>
                          {article.mainText &&
                            article.mainText
                              .split("\n")
                              .map((str, index, array) => (
                                <p
                                  key={index}
                                  className="text-[#909090] md:text-[18px] text-[16px] font-medium leading-[110%] article-text"
                                >
                                  {str}
                                  {index !== array.length - 1 && <br />}
                                </p>
                              ))}
                          <div>
                            {article.video && extractVideoId(article.video) && (
                              <YoutubeVideo
                                videoId={extractVideoId(article.video)!}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </React.Fragment>
                  ) : null
                )}
            </div>
          </div>
          <div className="navigation-buttons mx-auto flex justify-between lg:mt-[-35px] mt-[50px]">
            {prevArticle && (
              <a
                href={`/articles/${prevArticle.slug}`}
                className="btn-nav flex gap-[6px] items-center text-[20px] font-medium leading-[110%] text-[#909090] py-[5px] px-[15px] rounded-[20px] border-[#909090] border-[1px]"
              >
                <Image
                  src="/article/prev.svg"
                  alt="prev"
                  width={50}
                  height={50}
                  className="w-[20px] h-[20px]"
                />
                Prev
              </a>
            )}
            {nextArticle && (
              <a
                href={`/articles/${nextArticle.slug}`}
                className="ml-auto btn-nav flex gap-[6px] items-center text-[20px] font-medium leading-[110%] text-[#909090] py-[5px] px-[15px] rounded-[20px] border-[#909090] border-[1px]"
              >
                Next
                <Image
                  src="/article/next.svg"
                  alt="Next"
                  width={50}
                  height={50}
                  className="w-[20px] h-[20px]"
                />
              </a>
            )}
          </div>
        </div>
        <RelatedArticles displayIds={displayIds} />
      </div>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  return mainHubInfo.map((article) => ({
    slug: article.slug,
  }));
}

export default Article;
