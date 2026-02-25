import Header from '../components/Header';
import Footer from '../components/Footer';
import AboutHero from './sections/about-hero';
import Second from './sections/about-second';
import AboutContent from './sections/about-content';

export default function About() {
  return (
    <>
    <Header logoUrl="/logo.svg" headerClass="white-header" />
    <div className='main-container'>
      <AboutHero/>
      <Second/>
      <AboutContent/>
    </div>
    <Footer />
  </>
  )
}
