import Button from "@/app/components/elements/button";
import React from "react";
import { mainHubInfo } from "../../../niceHub/data/mainHubInfo";
import RelatedItem from "../components/related-item";

interface RelatedArticlesProps {
    displayIds: number[];
}

interface RelatedProps {
  id: number;
  data: string;
  nice: string;
  title: string;
  tag: string;
  bgImage: string;
  slug: string;
  hubType: string;
}
export default function RelatedArticles({ displayIds }: RelatedArticlesProps) {
  return (
    <div className="related-articles md:mb-[180px] mb-[100px]">
      <div className="flex justify-between md:items-center gap-[20px] mb-[40px] md:flex-row flex-col">
        <h2 className="md:text-[30px] text-[24px] font-semibold leading-[110%] uppercase">
            RELATED ARTICLES 
        </h2>
        <Button text="More news" url="/niceHub" />
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1">
        {mainHubInfo
          .filter((item) => displayIds.includes(item.id))
          .map((related: RelatedProps) => (
            <RelatedItem
              slug={related.slug}
              key={related.id}
              id={related.id}
              data={related.data}
              nice={related.nice}
              title={related.title}
              tag={related.tag}
              bgImage={related.bgImage}
              hubType={related.hubType}
            />
          ))}
      </div>
    </div>
  );
}
