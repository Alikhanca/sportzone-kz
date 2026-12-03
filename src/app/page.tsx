import DemoBanner from "@/components/DemoBanner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <div id="top">
        <DemoBanner />
      </div>
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
