import Header from "../components/Header";
import Footer from "../components/Footer";
import MainHub from "./sections/main-hub";

export default function Hub() {
  return (
    <>
      <Header logoUrl="/white-logo.svg" headerClass="dark-header" />
      <MainHub />
      <Footer />
    </>
  );
}
