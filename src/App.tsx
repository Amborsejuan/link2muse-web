import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AppShowcase } from './components/AppShowcase';
import { FeaturesBento } from './components/FeaturesBento';
import { PricingSection } from './components/PricingSection';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#2D2926]">
      <Navbar />
      <Hero />
      <AppShowcase />
      <FeaturesBento />
      <PricingSection />
      <FAQ />
      <Footer />
    </div>
  );
}
