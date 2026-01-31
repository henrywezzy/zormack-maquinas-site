// Sobre page - About Zormack
import { Award, Users, Target, Clock, Shield, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import Differentials from '@/components/Differentials';
import zormackLogo from '@/assets/zormack_icon.svg';
import aboutStatsImage from '@/assets/about-stats-image.png';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Sobre() {
  const { t } = useLanguage();

  const values = [
    { icon: Award, title: t('about.quality'), desc: t('about.qualityDesc') },
    { icon: Users, title: t('about.partnership'), desc: t('about.partnershipDesc') },
    { icon: Target, title: t('about.innovation'), desc: t('about.innovationDesc') },
    { icon: Clock, title: t('about.punctuality'), desc: t('about.punctualityDesc') },
    { icon: Shield, title: t('about.safety'), desc: t('about.safetyDesc') },
    { icon: Wrench, title: t('about.expertise'), desc: t('about.expertiseDesc') }
  ];

  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 md:pt-28 pb-8 md:pb-10 bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <img 
              src={zormackLogo} 
              alt="Zormack Logo" 
              className="w-16 h-16 mx-auto mb-4 drop-shadow-[0_0_20px_rgba(255,193,7,0.9)]" 
              style={{
                filter: 'invert(72%) sepia(58%) saturate(1000%) hue-rotate(6deg) brightness(104%) contrast(101%)'
              }} 
            />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t('about.title')} <span className="text-[#FFC107]">Zormack</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              {t('about.subtitle')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {t('about.historyTitle')} <span className="text-[#FFC107]">{t('about.historyHighlight')}</span>
                </h2>
                <div className="space-y-4 text-gray-300 text-lg">
                  <p>{t('about.historyP1')}</p>
                  <p>{t('about.historyP2')}</p>
                  <p>{t('about.historyP3')}</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={200}>
              <div className="space-y-6">
                <img 
                  src={aboutStatsImage} 
                  alt="Zormack Máquinas" 
                  className="w-full h-auto rounded-2xl object-cover"
                />
                <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#3A3A3A]">
                  <div className="flex flex-col sm:flex-row justify-around items-stretch gap-8 w-full">
                    <div className="flex-1 flex flex-col items-center text-center">
                      <div className="text-4xl md:text-5xl font-bold text-[#FFC107] mb-2 tabular-nums">22+</div>
                      <div className="text-gray-400">{t('about.experience')}</div>
                    </div>
                    <div className="flex-1 flex flex-col items-center text-center">
                      <div className="text-4xl md:text-5xl font-bold text-[#FFC107] mb-2 tabular-nums">1000+</div>
                      <div className="text-gray-400">{t('about.projects')}</div>
                    </div>
                    <div className="flex-1 flex flex-col items-center text-center">
                      <div className="text-4xl md:text-5xl font-bold text-[#FFC107] mb-2 tabular-nums">100+</div>
                      <div className="text-gray-400">{t('about.clients')}</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 md:py-24 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              {t('about.valuesTitle')} <span className="text-[#FFC107]">{t('about.valuesHighlight')}</span>
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-[#2A2A2A] rounded-xl p-6 border border-[#3A3A3A] hover:border-[#FFC107]/50 transition-all duration-300 group h-full">
                  <div className="w-14 h-14 bg-[#FFC107]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#FFC107]/20 transition-colors duration-300">
                    <item.icon className="w-7 h-7 text-[#FFC107]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <Differentials />

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t('about.ctaTitle')}
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              {t('about.ctaSubtitle')}
            </p>
            <Link 
              to="/contato" 
              className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-[#FFC107]/50"
            >
              {t('about.ctaButton')}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
