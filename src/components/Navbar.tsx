import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import zormackLogo from '@/assets/zormack_icon.svg';
import LanguageSelector from '@/components/LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useVisibleMenus } from '@/hooks/useMenus';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { data: menuItems = [] } = useVisibleMenus('navbar');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fallback links if no menu items from database
  const defaultLinks = [
    { label: t('nav.about'), url: '/sobre' },
    { label: t('nav.products'), url: '/produtos' },
    { label: t('nav.contact'), url: '/contato' }
  ];

  const navLinks = menuItems.length > 0 
    ? menuItems.map(item => ({ label: item.label, url: item.url }))
    : defaultLinks;

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('http')) {
      window.open(href, '_blank');
    } else {
      navigate(href);
    }
  };

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 pt-4 transition-all duration-300">
        <nav
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'bg-[#1A1A1A]/60 backdrop-blur-lg border border-[#FFC107]/20 shadow-lg shadow-black/20'
              : 'bg-[#1A1A1A]/25 backdrop-blur-md border border-[#3A3A3A]/30'
          }`}
        >
          <div className="px-6">
            <div className="flex items-center justify-between h-20">
              <div 
                className="flex items-center gap-0 cursor-pointer group transition-all duration-300 hover:scale-105" 
                onClick={handleLogoClick}
              >
                <img 
                  src={zormackLogo} 
                  alt="Zormack Logo" 
                  className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-[0_0_10px_rgba(255,193,7,0.9)] transition-all duration-300 group-hover:drop-shadow-[0_0_20px_rgba(255,193,7,1)] -mt-2 md:-mt-3 -mr-2" 
                  style={{ filter: 'invert(72%) sepia(58%) saturate(1000%) hue-rotate(6deg) brightness(104%) contrast(101%)' }}
                />
                <div className="flex flex-col justify-center">
                  <div className="text-white font-bold text-base md:text-lg leading-tight transition-all duration-300 group-hover:text-[#FFC107] drop-shadow-[0_0_5px_rgba(255,193,7,0.5)] group-hover:drop-shadow-[0_0_10px_rgba(255,193,7,0.8)]">ZORMACK</div>
                  <div className="text-[#FFC107] text-[10px] md:text-xs font-semibold leading-tight transition-all duration-300 drop-shadow-[0_0_5px_rgba(255,193,7,0.5)] group-hover:drop-shadow-[0_0_10px_rgba(255,193,7,0.8)]">MÁQUINAS</div>
                </div>
              </div>

              <div className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.url;
                  return (
                    <button
                      key={link.url}
                      onClick={() => handleNavClick(link.url)}
                      className={`font-semibold transition-colors duration-300 relative group ${
                        isActive ? 'text-[#FFC107]' : 'text-gray-300 hover:text-[#FFC107]'
                      }`}
                    >
                      {link.label}
                      <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#FFC107] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}></span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-4">
                <LanguageSelector />
                <button
                  onClick={() => handleNavClick('/contato')}
                  className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-[#FFC107]/50"
                >
                  {t('nav.quote')}
                </button>
              </div>

              <div className="flex lg:hidden items-center gap-2">
                <LanguageSelector />
                <button
                  className="text-white p-2 hover:bg-[#3A3A3A] rounded-lg transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          <div className="absolute top-24 left-4 right-4">
            <div className="bg-[#1A1A1A]/95 backdrop-blur-lg border border-[#FFC107]/20 shadow-2xl rounded-2xl p-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.url;
                  return (
                    <button
                      key={link.url}
                      onClick={() => handleNavClick(link.url)}
                      className={`font-semibold py-3 px-4 rounded-lg transition-all duration-300 text-left ${
                        isActive 
                          ? 'text-[#FFC107] bg-[#FFC107]/10 border-l-2 border-[#FFC107]' 
                          : 'text-gray-300 hover:text-[#FFC107] hover:bg-[#3A3A3A]'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
                <button
                  onClick={() => handleNavClick('/contato')}
                  className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-6 py-3 rounded-lg font-bold transition-all duration-300 shadow-lg mt-2"
                >
                  {t('nav.quote')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
