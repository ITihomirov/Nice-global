import AboutSection from "../components/about-section"
import { aboutInfo } from "../data/aboutInfo";

interface AboutPropsType {
  id: number;
  firstText: string;
  secondText: string;
  lastText: string;
  icon: string;
  title: string;
  mainImage: string;
  reverseOrder?: boolean;
}

export default function AboutContent() {
  return (
    <div>
      {aboutInfo.map((section: AboutPropsType) => (
        <AboutSection
          key={section.id}
          id={section.id}
          firstText={section.firstText}
          secondText={section.secondText}
          lastText={section.lastText}
          icon={section.icon}
          title={section.title}
          mainImage={section.mainImage}
          reverseOrder={section.reverseOrder}
        />
      ))}
    </div>
  );
}
