import { ServicesPageItem } from "../components/services-item";
import { ServicesMainInfo } from "../data/servicesInfo";

interface ServicesPagePropsType {
  id: number;
  title: string;
  text: string;
  icon: string;
  image: string;
}

export default function ServicesContent() {
  return (
    <div className="about-content md:mb-[200px] mb-[80px] flex flex-col">
      {ServicesMainInfo.map((serviceItem: ServicesPagePropsType) => (
        <ServicesPageItem
          key={serviceItem.id}
          id={serviceItem.id}
          title={serviceItem.title}
          text={serviceItem.text}
          icon={serviceItem.icon}
          image={serviceItem.image}
        />
      ))}
    </div>
  );
}
