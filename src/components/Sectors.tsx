import { CircleDot, TreeDeciduous, Antenna, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Sectors() {
  const { elementRef, isVisible } = useScrollReveal();
  const { t } = useLanguage();
  
  const sectors = [
    {
      icon: CircleDot,
      title: t('sectors.sawmills'),
      description: t('sectors.sawmillsDesc'),
      features: [t('sectors.sawmillsF1'), t('sectors.sawmillsF2'), t('sectors.sawmillsF3')],
      link: '/produtos/madeireira'
    },
    {
      icon: TreeDeciduous,
      title: t('sectors.lumber'),
      description: t('sectors.lumberDesc'),
      features: [t('sectors.lumberF1'), t('sectors.lumberF2'), t('sectors.lumberF3')],
      link: '/produtos/moveleira'
    },
    {
      icon: Antenna,
      title: t('sectors.fiberPoles'),
      description: t('sectors.fiberPolesDesc'),
      features: [t('sectors.fiberPolesF1'), t('sectors.fiberPolesF2'), t('sectors.fiberPolesF3')],
      link: '/produtos/postes-fibra'
    },
    {
      icon: Wrench,
      title: t('sectors.specialProjects'),
      description: t('sectors.specialProjectsDesc'),
      features: [t('sectors.specialProjectsF1'), t('sectors.specialProjectsF2'), t('sectors.specialProjectsF3')],
      link: '/produtos/projetos-especiais'
    }
  ];

  return (
    <section id="sectors" ref={elementRef} className="py-24 bg-[#1A1A1A] relative">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `linear-gradient(#FFC107 1px, transparent 1px), linear-gradient(90deg, #FFC107 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'scroll-reveal-active' : ''}`}>
          <div className="inline-block mb-4">
            <span className="text-[#FFC107] font-bold text-sm tracking-widest uppercase">{t('sectors.label')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('sectors.title1')}<br />{t('sectors.title2')}
          </h2>
          <div className="w-24 h-1 bg-[#FFC107] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
              <Link 
                key={index} 
                to={sector.link}
                className={`group bg-[#2A2A2A] border border-[#3A3A3A] hover:border-[#FFC107] p-8 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#FFC107]/20 scroll-reveal scroll-reveal-delay-${(index + 1) * 100} ${isVisible ? 'scroll-reveal-active' : ''} block`}
              >
                <div className="bg-[#3A3A3A] group-hover:bg-[#FFC107] w-16 h-16 rounded-lg flex items-center justify-center mb-6 transition-colors duration-300 mx-auto">
                  <Icon className="w-8 h-8 text-[#FFC107] group-hover:text-[#1A1A1A] transition-colors duration-300" />
                </div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#FFC107] transition-colors duration-300">
                  {sector.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                  {sector.description}
                </p>

                <div className="mt-6 pt-6 border-t border-[#3A3A3A] group-hover:border-[#FFC107]/30 transition-colors duration-300">
                  <span className="text-[#FFC107] font-semibold hover:gap-3 flex items-center gap-2 transition-all duration-300">
                    {t('sectors.learnMore')}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}