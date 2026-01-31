import { Settings, Wrench, Box, Cpu } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Solutions() {
  const { elementRef, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  const solutions = [
    {
      icon: Settings,
      title: t('solutions.customMachines'),
      description: t('solutions.customMachinesDesc')
    },
    {
      icon: Wrench,
      title: t('solutions.fiberLine'),
      description: t('solutions.fiberLineDesc')
    },
    {
      icon: Box,
      title: t('solutions.industrialMolds'),
      description: t('solutions.industrialMoldsDesc')
    },
    {
      icon: Cpu,
      title: t('solutions.automation'),
      description: t('solutions.automationDesc')
    }
  ];

  return (
    <section
      id="solutions"
      ref={elementRef}
      className="py-24 bg-[#2A2A2A] relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'scroll-reveal-active' : ''}`}>
          <div className="inline-block mb-4">
            <span className="text-[#FFC107] font-bold text-sm tracking-widest uppercase">{t('solutions.label')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('solutions.title1')}<br />{t('solutions.title2')}
          </h2>
          <div className="w-24 h-1 bg-[#FFC107] mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            {t('solutions.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={index}
                className={`group bg-[#1A1A1A] border-2 border-[#3A3A3A] hover:border-[#FFC107] p-8 rounded-lg transition-all duration-300 hover:bg-[#252525] scroll-reveal scroll-reveal-delay-${(index + 1) * 100} ${isVisible ? 'scroll-reveal-active' : ''}`}
              >
                <div className="flex items-start gap-6">
                  <div className="bg-[#3A3A3A] group-hover:bg-[#FFC107] w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-[#FFC107] group-hover:text-[#1A1A1A] transition-colors duration-300" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FFC107] transition-colors duration-300">
                      {solution.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
