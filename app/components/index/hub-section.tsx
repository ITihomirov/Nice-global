import Button from "../elements/button";
import { HubItem } from "../elements/hub-item";
import { mainHubInfo } from "../../niceHub/data/mainHubInfo";

interface hubPropsType {
  id: number;
  data: string;
  title: string;
  text: string;
  slug: string;
}
export default function NiceHub() {
  const selectedIds = [1, 3, 6]; 

  return (
    <div className="hub-section  md:mt-[125px] md:mb-[180px] mb-[80px]">
      <div className="flex justify-between items-center md:mb-[60px] mb-[30px]">
        <h2 className="section-title">nice hub</h2>
        <Button url="/niceHub" text="more news" additionalClass="uppercase" />
      </div>
      <div className="w-full hub-repeater">
        {mainHubInfo
          .filter((hub) => selectedIds.includes(hub.id))
          .map((hub: hubPropsType) => (
            <HubItem
              id={hub.id}
              key={hub.id}
              title={hub.title}
              text={hub.text}
              data={hub.data}
              slug={hub.slug}
            />
          ))}
      </div>
    </div>
  );
}
