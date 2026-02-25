import Header from "../components/Header";
import Footer from "../components/Footer";
import Terms from "./sections/terms-section";

export default function PolicyPage() {
  return (
    <>
      <Header logoUrl="/logo.svg" headerClass="white-header" />
      <Terms />
      <Footer />
    </>
  );
}
