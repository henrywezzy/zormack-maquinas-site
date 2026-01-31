import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronRight, ChevronLeft, Building2, Package, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

// Importação das imagens do Hero
import hero1 from '@/assets/hero-1.png';
import hero2 from '@/assets/hero-2.png';
import hero3 from '@/assets/hero-3.png';

export default function Hero() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [scrollY, setScrollY] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const autoplayInterval = useRef<NodeJS.Timeout | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Dados dos cards de navegação
  const navigationCards = [
    {
      id: 'about',
      title: t('hero.aboutUs'),
      description: t('hero.aboutDesc'),
      icon: Building2,
      href: '/sobre',
      image: hero2
    },
    {
      id: 'solutions',
      title: t('hero.products'),
      description: t('hero.productsDesc'),
      icon: Package,
      href: '/produtos',
      image: hero1
    },
    {
      id: 'contact',
      title: t('hero.requestQuote'),
      description: t('hero.quoteDesc'),
      icon: FileText,
      href: '/contato',
      image: hero3
    }
  ];

  // Parallax scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        if (rect.bottom > 0) {
          setScrollY(window.scrollY);
        }
      }
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Função para ir ao próximo card
  const goToNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setDirection('next');
    setPreviousIndex(currentIndex);
    setCurrentIndex(prev => (prev + 1) % navigationCards.length);
    setTimeout(() => setIsTransitioning(false), 2000);
  }, [isTransitioning, currentIndex, navigationCards.length]);

  // Função para ir ao card anterior
  const goToPrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setDirection('prev');
    setPreviousIndex(currentIndex);
    setCurrentIndex(prev => (prev - 1 + navigationCards.length) % navigationCards.length);
    setTimeout(() => setIsTransitioning(false), 2000);
  }, [isTransitioning, currentIndex, navigationCards.length]);

  // Função para ir a um card específico
  const goToIndex = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setDirection(index > currentIndex ? 'next' : 'prev');
    setPreviousIndex(currentIndex);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 2000);
  }, [isTransitioning, currentIndex]);

  // Autoplay - 10 segundos por card
  useEffect(() => {
    if (isPaused) {
      if (autoplayInterval.current) {
        clearInterval(autoplayInterval.current);
        autoplayInterval.current = null;
      }
      return;
    }
    autoplayInterval.current = setInterval(goToNext, 10000);
    return () => {
      if (autoplayInterval.current) {
        clearInterval(autoplayInterval.current);
      }
    };
  }, [isPaused, goToNext]);

  // Handlers de touch para swipe no mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };


  return (
    <section ref={heroRef} id="hero" className="relative min-h-screen overflow-hidden">
      {/* Carousel Fullwidth como Background */}
      <div 
        className="absolute inset-0" 
        onMouseEnter={() => setIsPaused(true)} 
        onMouseLeave={() => setIsPaused(false)} 
        onTouchStart={handleTouchStart} 
        onTouchMove={handleTouchMove} 
        onTouchEnd={handleTouchEnd}
      >
        {navigationCards.map((card, index) => {
          const isActive = index === currentIndex;
          return (
            <div 
              key={card.id} 
              className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
              {/* Imagem fullwidth com parallax */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-100 ease-out will-change-transform" 
                style={{
                  backgroundImage: `url(${card.image})`,
                  transform: `translateY(${scrollY * 0.3}px) scale(1.1)`
                }} 
              />
              
              {/* Overlay gradiente cinematográfico */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
            </div>
          );
        })}
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-20 min-h-screen flex flex-col">
        {/* Spacer para navbar */}
        <div className="h-20 md:h-24" />
        
        {/* Layout Principal - Split screen em desktop */}
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 lg:px-12 xl:px-20 py-8 lg:py-0">
          
          {/* Lado Esquerdo - Texto Principal */}
          <div className="w-full lg:w-1/2 xl:w-2/5 text-center lg:text-left mb-8 lg:mb-0 lg:pr-8 xl:pr-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-4 md:mb-6 leading-[1.1]">
              {t('hero.title1')}<br />
              <span className="text-[#FFC107]">{t('hero.title2')}</span><br />
              {t('hero.title3')}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
              {t('hero.subtitle')}
            </p>

            {/* Stats inline */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 md:gap-8">
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#FFC107]">22+</div>
                <div className="text-gray-400 text-xs md:text-sm">{t('hero.years')}</div>
              </div>
              <div className="w-px h-12 bg-white/20 hidden sm:block" />
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#FFC107]">1000+</div>
                <div className="text-gray-400 text-xs md:text-sm">{t('hero.machines')}</div>
              </div>
              <div className="w-px h-12 bg-white/20 hidden sm:block" />
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#FFC107]">100%</div>
                <div className="text-gray-400 text-xs md:text-sm">{t('hero.customized')}</div>
              </div>
            </div>
          </div>

          {/* Lado Direito - Cards de Navegação */}
          <div className="w-full lg:w-1/2 xl:w-3/5 flex flex-col items-center lg:items-end">
            {/* Cards Container */}
            <div className="w-full max-w-2xl lg:max-w-none">
              {navigationCards.map((card, index) => {
                const IconComponent = card.icon;
                const isActive = index === currentIndex;
                return (
                  <Link 
                    key={card.id} 
                    to={card.href} 
                    className={`block transition-all duration-[2000ms] ease-in-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 absolute pointer-events-none translate-y-4'}`} 
                    aria-label={`${t('hero.navigateTo')} ${card.title}`} 
                    aria-hidden={!isActive} 
                    tabIndex={isActive ? 0 : -1}
                  >
                    <div className="group relative overflow-hidden rounded-2xl lg:rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[#FFC107]/40 transition-all duration-500 hover:bg-white/10">
                      {/* Glow effect */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-[#FFC107]/20 via-transparent to-[#FFC107]/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      
                      <div className="relative p-6 sm:p-8 lg:p-10">
                        {/* Header com ícone e badge */}
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#FFC107]/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-[#FFC107]/30 group-hover:scale-110 transition-all duration-500">
                              <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-[#FFC107]" />
                            </div>
                            <div>
                              <span className="text-[#FFC107]/60 text-xs font-medium tracking-wider uppercase">
                                {String(index + 1).padStart(2, '0')} / {String(navigationCards.length).padStart(2, '0')}
                              </span>
                              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                                {card.title}
                              </h3>
                            </div>
                          </div>
                          
                          {/* Arrow */}
                          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#FFC107] group-hover:bg-[#FFC107] transition-all duration-500">
                            <ChevronRight className="w-6 h-6 text-white/60 group-hover:text-[#1A1A1A] group-hover:translate-x-1 transition-all duration-300" />
                          </div>
                        </div>
                        
                        {/* Description */}
                        <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-6 max-w-lg">
                          {card.description}
                        </p>
                        
                        {/* CTA */}
                        <div className="flex items-center gap-2 text-[#FFC107] font-semibold">
                          <span>{t('hero.explore')}</span>
                          <div className="w-8 h-0.5 bg-[#FFC107] group-hover:w-12 transition-all duration-300" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Indicadores */}
            <div className="flex items-center gap-4 mt-8">
              {/* Botão anterior */}
              <button 
                onClick={goToPrev} 
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#FFC107] hover:bg-[#FFC107] text-white/60 hover:text-[#1A1A1A] transition-all duration-300" 
                aria-label={t('hero.previousCard')}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {/* Dots */}
              <div className="flex items-center gap-2">
                {navigationCards.map((card, index) => (
                  <button 
                    key={card.id} 
                    onClick={() => goToIndex(index)} 
                    className={`relative h-1 rounded-full transition-all duration-500 overflow-hidden ${index === currentIndex ? 'w-12 bg-[#FFC107]/30' : 'w-6 bg-white/20 hover:bg-white/40'}`} 
                    aria-label={`${t('hero.goTo')} ${card.title}`} 
                    aria-current={index === currentIndex ? 'true' : 'false'}
                  >
                    {index === currentIndex && !isPaused && (
                      <div 
                        className="absolute inset-0 bg-[#FFC107] rounded-full origin-left" 
                        style={{ animation: 'progressBar 10s linear infinite' }} 
                      />
                    )}
                    {index === currentIndex && isPaused && (
                      <div className="absolute inset-0 bg-[#FFC107] rounded-full" />
                    )}
                  </button>
                ))}
              </div>
              
              {/* Botão próximo */}
              <button 
                onClick={goToNext} 
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#FFC107] hover:bg-[#FFC107] text-white/60 hover:text-[#1A1A1A] transition-all duration-300" 
                aria-label={t('hero.nextCard')}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center pb-8">
          <div className="flex flex-col items-center gap-2 text-white/40">
            <span className="text-xs tracking-widest uppercase">{t('hero.scroll')}</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        </div>
      </div>

      {/* Animação CSS */}
      <style>{`
        @keyframes progressBar {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
