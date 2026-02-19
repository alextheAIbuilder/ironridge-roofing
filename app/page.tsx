import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Materials from "./components/Materials";
import StormBanner from "./components/StormBanner";
import Financing from "./components/Financing";
import Gallery from "./components/Gallery";
import Insurance from "./components/Insurance";
import Reviews from "./components/Reviews";
import InspectionForm from "./components/InspectionForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Materials />
      <StormBanner />
      <Financing />
      <Gallery />
      <Insurance />
      <Reviews />
      <InspectionForm />
      <Footer />
    </main>
  );
}
