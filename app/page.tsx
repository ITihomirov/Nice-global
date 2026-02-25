import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/index/hero-section';
import OurLocations from './components/index/locations-section';
import BeliefStatement from './components/index/belief-statement';
import Services from './components/index/services-section';
import NiceHub from './components/index/hub-section';
import Industries from './components/index/industries-section';
import Testimonials from './components/index/testimonials-section';
import PciCompliance from './components/index/compliance-section';
import Affiliates from './components/index/affiliates-setion';

export default function Home() {
  return (
    <>
    <Header logoUrl="/logo.svg" headerClass="white-header" />
    <div className='main-container'>
      <Hero/>
      <OurLocations/>
      <BeliefStatement/>
      <Services/>
      <NiceHub/>
      <Industries/>
      <Testimonials/>
      <PciCompliance/>
      <Affiliates title="our affiliates" />
    </div>
    <Footer />
  </>
  )
}
