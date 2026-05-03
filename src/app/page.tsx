import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import BrandValue from '@/components/BrandValue';
import ExpertiseSection from '@/components/ExpertiseSection';
import Process from '@/components/Process';
import Applications from '@/components/Applications';
import Trust from '@/components/Trust';
import Regions from '@/components/Regions';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import StructuredData from '@/components/StructuredData';
import ScrollObserver from '@/components/ScrollObserver';

export default function Home() {
  return (
    <>
      <StructuredData />
      <ScrollObserver />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Products />
        <BrandValue />
        <ExpertiseSection />
        <Process />
        <Applications />
        <Trust />
        <Regions />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
