import { Link } from 'react-router-dom';
import { ArrowRight, Loader2, Package } from 'lucide-react';
import { icons } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCategories } from '@/hooks/useProducts';

// Get icon component from name using the icons object
const getIconForCategory = (iconName: string | null) => {
  if (!iconName) return Package;
  const Icon = icons[iconName as keyof typeof icons];
  return Icon || Package;
};

export default function Produtos() {
  const { t } = useLanguage();
  const { categories, isLoading } = useCategories();
  
  // Filter only active categories
  const activeCategories = categories.filter(cat => cat.is_active);

  const benefits = [{
    numero: '01',
    titulo: t('products.benefit1'),
    desc: t('products.benefit1Desc')
  }, {
    numero: '02',
    titulo: t('products.benefit2'),
    desc: t('products.benefit2Desc')
  }, {
    numero: '03',
    titulo: t('products.benefit3'),
    desc: t('products.benefit3Desc')
  }, {
    numero: '04',
    titulo: t('products.benefit4'),
    desc: t('products.benefit4Desc')
  }];

  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t('products.title')} <span className="text-[#FFC107]">{t('products.highlight')}</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              {t('products.subtitle')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Setores que Atuamos */}
      <section className="py-16 md:py-24 bg-[#1A1A1A] relative">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(#FFC107 1px, transparent 1px), linear-gradient(90deg, #FFC107 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-12 w-12 animate-spin text-[#FFC107]" />
            </div>
          ) : activeCategories.length === 0 ? (
            <div className="text-center py-16">
              <Package className="h-16 w-16 text-[#FFC107]/30 mx-auto mb-4" />
              <p className="text-gray-400">{t('common.noSectorsFound')}</p>
            </div>
          ) : (
            <div className={`grid md:grid-cols-2 ${activeCategories.length >= 4 ? 'lg:grid-cols-4' : activeCategories.length === 3 ? 'lg:grid-cols-3' : ''} gap-8`}>
              {activeCategories.map((category, index) => {
                const Icon = getIconForCategory((category as any).icon_name);
                return (
                  <ScrollReveal key={category.id} delay={index * 100}>
                    <Link 
                      to={`/produtos/${category.slug}`}
                      className="group bg-[#2A2A2A] border border-[#3A3A3A] hover:border-[#FFC107] p-8 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#FFC107]/20 h-full flex flex-col block"
                    >
                      <div className="bg-[#3A3A3A] group-hover:bg-[#FFC107] w-16 h-16 rounded-lg flex items-center justify-center mb-6 transition-colors duration-300 mx-auto">
                        <Icon className="w-8 h-8 text-[#FFC107] group-hover:text-[#1A1A1A] transition-colors duration-300" />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FFC107] transition-colors duration-300 text-left">
                        {category.name}
                      </h3>

                      <p className="text-gray-400 mb-6 leading-relaxed text-left flex-1 break-words overflow-hidden">
                        {category.description || ''}
                      </p>


                      <span className="inline-flex items-center gap-2 text-[#FFC107] group-hover:text-[#FFD54F] font-semibold text-sm transition-colors duration-300 mt-auto">
                        {t('sectors.learnMore')}
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </div>
      </section>


      {/* Diferenciais */}
      <section className="py-16 md:py-24 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              {t('products.whyChoose')} <span className="text-[#FFC107]">{t('products.whyChooseHighlight')}</span>?
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, index) => (
              <ScrollReveal key={index} delay={index * 150}>
                <div className="text-center p-6">
                  <div className="text-5xl font-bold text-[#FFC107]/30 mb-4">{item.numero}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.titulo}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t('products.ctaTitle')}
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              {t('products.ctaSubtitle')}
            </p>
            <Link to="/contato" className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-[#FFC107]/50">
              {t('products.ctaButton')}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
