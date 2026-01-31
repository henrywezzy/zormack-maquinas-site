import { Ruler, Hammer, Shield, Headphones, Sparkles, Target } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Differentials() {
  const { elementRef, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  const differentials = [
    {
      icon: Target,
      title: t('differentials.customProjects'),
      description: t('differentials.customProjectsDesc')
    },
    {
      icon: Ruler,
      title: t('differentials.ownEngineering'),
      description: t('differentials.ownEngineeringDesc')
    },
    {
      icon: Shield,
      title: t('differentials.durability'),
      description: t('differentials.durabilityDesc')
    },
    {
      icon: Sparkles,
      title: t('differentials.precision'),
      description: t('differentials.precisionDesc')
    },
    {
      icon: Hammer,
      title: t('differentials.robustFabrication'),
      description: t('differentials.robustFabricationDesc')
    },
    {
      icon: Headphones,
      title: t('differentials.technicalSupport'),
      description: t('differentials.technicalSupportDesc')
    }
  ];

  return (
    <section
      ref={elementRef}
      className="py-24 bg-[#1A1A1A] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#FFC107]/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'scroll-reveal-active' : ''}`}>
          <div className="inline-block mb-4">
            <span className="text-[#FFC107] font-bold text-sm tracking-widest uppercase">{t('differentials.label')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('differentials.title1')}<br />{t('differentials.title2')}
          </h2>
          <div className="w-24 h-1 bg-[#FFC107] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <div
                key={index}
                className={`bg-[#2A2A2A] border border-[#3A3A3A] p-6 rounded-lg hover:border-[#FFC107] transition-all duration-300 group scroll-reveal scroll-reveal-delay-${(index + 1) * 100 % 400} ${isVisible ? 'scroll-reveal-active' : ''}`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="bg-[#3A3A3A] group-hover:bg-[#FFC107] w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-[#FFC107] group-hover:text-[#1A1A1A] transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{diff.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{diff.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
