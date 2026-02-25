import Image from "next/image";
import React from "react";

interface ShareProps {
  title: string;
  url: string;
}

const ShareButtons: React.FC<ShareProps> = ({ title, url }) => {
  return ( 
    <div className="share-buttons lg:w-fit lg:mt-[60px] mt-[30px] max-w-[690px] mx-auto text-center lg:text-left">
      <h2 className="md:text-[24px] text-[20px] font-medium leading-[110%] lg:mb-[30px] mb-[20px]">
        Share this article:
      </h2>

      <div className=" flex items-center gap-[15px] flex-wrap">
        <a
          href={`mailto:?subject=${title}&body=${url}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/article/email.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
        <a
          href={`https://vk.com/share.php?url=${url}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/article/vk.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
        <a
          href={`https://pinterest.com/pin/create/button/?url=${url}&description=${title}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/article/pinterest.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
        <a
          href={`https://www.tumblr.com/widgets/share/tool?canonicalUrl=${url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[100%]"
        >
          <Image
            src="/article/tumblr.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
        <a
          href={`https://reddit.com/submit?url=${url}&title=${title}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/article/reddit.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
        <a
          href={`https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/article/linkedin.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/article/facebook.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${title}&url=${url}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/article/twitter.png"
            alt="Email"
            width={50}
            height={50}
            className="w-[20px] h-[20px]"
          />
        </a>
      </div>
    </div>
  );
};

export default ShareButtons;
