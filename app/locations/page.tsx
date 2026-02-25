"use client"
import Header from "../components/Header";
import Footer from "../components/Footer";
import LocationsSection from "./sections/locations-section";


export default function Locations() { 
  return (
    <>
      <Header logoUrl="/logo.svg" headerClass="white-header" />
      <div className="main-container">
        <LocationsSection />
      </div>
      <Footer />
    </>
  );
}
