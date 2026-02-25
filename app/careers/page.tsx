import Header from '../components/Header';
import Footer from '../components/Footer';
import CareersHero from '../careers/sections/careers-hero';
import CareersBenefits from '../careers/sections/careers-benefits';
import CareersTestimonials from '../careers/sections/careers-testimonials';
import ApplySection from '../careers/sections/apply-section';

export default function Careers() {
  return (
    <>
    <Header logoUrl="/logo.svg" headerClass="white-header" />
    <div className='main-container'>
        <CareersHero/>
        <CareersBenefits/>
        <CareersTestimonials/>
        <ApplySection/>
    </div>
    <Footer />
  </>
  )
}
