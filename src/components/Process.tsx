import { ClipboardList, PenTool, Factory, TestTube, Truck } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Process() {
  const { elementRef, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  const steps = [
    {
      icon: ClipboardList,
      number: '01',
      title: t('process.step1Title'),
      description: t('process.step1Desc')
    },
    {
      icon: PenTool,
      number: '02',
      title: t('process.step2Title'),
      description: t('process.step2Desc')
    },
    {
      icon: Factory,
      number: '03',
      title: t('process.step3Title'),
      description: t('process.step3Desc')
    },
    {
      icon: TestTube,
      number: '04',
      title: t('process.step4Title'),
      description: t('process.step4Desc')
    },
    {
      icon: Truck,
      number: '05',
      title: t('process.step5Title'),
      description: t('process.step5Desc')
    }
  ];

  return (
    <section
      id="process"
      ref={elementRef}
      className="py-24 bg-[#2A2A2A] relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'scroll-reveal-active' : ''}`}>
          <div className="inline-block mb-4">
            <span className="text-[#FFC107] font-bold text-sm tracking-widest uppercase">{t('process.label')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('process.title1')}<br />{t('process.title2')}
          </h2>
          <div className="w-24 h-1 bg-[#FFC107] mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            {t('process.subtitle')}
          </p>
        </div>

        <div className="relative">
          {/* Linha conectora - apenas desktop */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-[#FFC107]/60 to-transparent"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className={`flex flex-col items-center text-center scroll-reveal scroll-reveal-delay-${(index + 1) * 100} ${isVisible ? 'scroll-reveal-active' : ''}`}
                >
                  {/* Ícone circular com número */}
                  <div className="relative mb-8">
                    <div className="bg-[#1A1A1A] border-2 border-[#3A3A3A] hover:border-[#FFC107] w-20 h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center transition-all duration-300 group shadow-lg shadow-black/30">
                      <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-[#FFC107] group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    {/* Badge do número */}
                    <div className="absolute -top-2 -right-2 bg-[#FFC107] text-[#1A1A1A] w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center font-bold text-xs lg:text-sm shadow-md">
                      {step.number}
                    </div>
                  </div>

                  {/* Conteúdo do card */}
                  <div className="space-y-3">
                    <h3 className="text-lg lg:text-xl font-bold text-white">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-[220px] mx-auto">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
