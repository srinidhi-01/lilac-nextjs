import Hero from '@/components/sections/Hero';
import Fulfilling from '@/components/sections/Fulfilling';
import Specialties from '@/components/sections/Specialties';
import Alone from '@/components/sections/Alone';
import About from '@/components/sections/About';
import FAQs from '@/components/sections/FAQs';
import Professional from '@/components/sections/Professional';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="bg-pageBg min-h-screen overflow-x-hidden">
      <Hero />
      <Fulfilling />
      <Specialties />
      <Alone />
      <About />
      <FAQs />
      <Professional />
      <CTA />
      <Footer />
    </main>
  );
}
