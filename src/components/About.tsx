import { Factory, Cog, Award } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { elementRef, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  return (
    <section
      id="about"
      ref={elementRef}
      className="py-24 bg-[#2A2A2A] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFC107] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'scroll-reveal-active' : ''}`}>
          <div className="inline-block mb-4">
            <span className="text-[#FFC107] font-bold text-sm tracking-widest uppercase">{t('aboutSection.label')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('aboutSection.title1')}<br />{t('aboutSection.title2')}
          </h2>
          <div className="w-24 h-1 bg-[#FFC107] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`scroll-reveal scroll-reveal-delay-100 ${isVisible ? 'scroll-reveal-active' : ''}`}>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {t('aboutSection.p1')}
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {t('aboutSection.p2')}
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {t('aboutSection.p3')}
            </p>

            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-[#FFC107] to-transparent"></div>
              <span className="text-[#FFC107] font-semibold">{t('aboutSection.engineeringLabel')}</span>
              <div className="h-px flex-1 bg-gradient-to-l from-[#FFC107] to-transparent"></div>
            </div>
          </div>

          <div className={`space-y-6 scroll-reveal scroll-reveal-delay-200 ${isVisible ? 'scroll-reveal-active' : ''}`}>
            <div className="bg-[#3A3A3A] border-l-4 border-[#FFC107] p-6 rounded-r-lg hover:bg-[#404040] transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-[#FFC107] p-3 rounded-lg">
                  <Factory className="w-6 h-6 text-[#1A1A1A]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">{t('aboutSection.completeFabrication')}</h3>
                  <p className="text-gray-400">{t('aboutSection.completeFabricationDesc')}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#3A3A3A] border-l-4 border-[#FFC107] p-6 rounded-r-lg hover:bg-[#404040] transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-[#FFC107] p-3 rounded-lg">
                  <Cog className="w-6 h-6 text-[#1A1A1A]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">{t('aboutSection.customSolutions')}</h3>
                  <p className="text-gray-400">{t('aboutSection.customSolutionsDesc')}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#3A3A3A] border-l-4 border-[#FFC107] p-6 rounded-r-lg hover:bg-[#404040] transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-[#FFC107] p-3 rounded-lg">
                  <Award className="w-6 h-6 text-[#1A1A1A]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">{t('aboutSection.technicalExcellence')}</h3>
                  <p className="text-gray-400">{t('aboutSection.technicalExcellenceDesc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
