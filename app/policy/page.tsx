import Header from "../components/Header";
import Footer from "../components/Footer";
import Policy from "./sections/policy-section";

export default function PolicyPage() {
  return (
    <>
      <Header logoUrl="/logo.svg" headerClass="white-header" />
      <Policy />
      <Footer />
    </>
  );
}
