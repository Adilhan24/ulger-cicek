import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import PopularProducts from "@/components/PopularProducts";
import WhyUs from "@/components/WhyUs";
import VideoSection from "@/components/VideoSection";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import InstagramGrid from "@/components/InstagramGrid";
import Gallery from "@/components/Gallery";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Categories />
      <PopularProducts />
      <WhyUs />
      <VideoSection />
      <Stats />
      <Testimonials />
      <InstagramGrid />
      <Gallery />
      <Blog />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
