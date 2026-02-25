import Header from '../components/Header';
import Footer from '../components/Footer';
import ServicesHero from './sections/services-hero';
import ServicesContent from './sections/services-content';

export default function Services() {
  return (
    <>
    <Header logoUrl="/logo.svg" headerClass="white-header" />
    <div className='main-container'>
      <ServicesHero/>
      <ServicesContent/>
    </div>
    <Footer />
  </>
  )
}
