import { Link } from 'react-router-dom';
import { Antenna, ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import ProductCard from '@/components/ProductCard';
import { useLanguage } from '@/contexts/LanguageContext';

export default function PostesFibra() {
  const { t } = useLanguage();

  const products = [
    { name: t('products.fiber.filamentWinding'), link: '/produtos/postes-fibra/filament-winding', image: '' },
    { name: t('products.fiber.demolding'), link: '/produtos/postes-fibra/desmolde', image: '' },
    { name: t('products.fiber.drill'), link: '/produtos/postes-fibra/furadeira', image: '' },
    { name: t('products.fiber.nippleAssembly'), link: '/produtos/postes-fibra/montagem-niple', image: '' },
    { name: t('products.fiber.nippleMachining'), link: '/produtos/postes-fibra/usinagem-niple', image: '' },
    { name: t('products.fiber.mandrel'), link: '/produtos/postes-fibra/mandril', image: '' },
  ];

  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <Link 
              to="/produtos" 
              className="inline-flex items-center gap-2 text-gray-400 hover:text-[#FFC107] transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('sectors.backToProducts')}
            </Link>
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#FFC107] w-16 h-16 rounded-lg flex items-center justify-center">
                <Antenna className="w-8 h-8 text-[#1A1A1A]" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                {t('sectors.fiberPoles')}
              </h1>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl">
              {t('sectors.fiberPolesDesc')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t('sectors.ourProducts')}
              </h2>
              <div className="w-24 h-1 bg-[#FFC107] mx-auto"></div>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <ProductCard
                  name={product.name}
                  link={product.link}
                  image={product.image || undefined}
                  icon={Antenna}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#2A2A2A]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t('products.ctaTitle')}
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              {t('products.ctaSubtitle')}
            </p>
            <Link 
              to="/contato" 
              className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-[#FFC107]/50"
            >
              {t('sectors.requestQuote')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
