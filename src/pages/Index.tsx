import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Sectors from '@/components/Sectors';
import Solutions from '@/components/Solutions';
import Process from '@/components/Process';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />
      <Hero />
      <About />
      <Sectors />
      <Solutions />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
