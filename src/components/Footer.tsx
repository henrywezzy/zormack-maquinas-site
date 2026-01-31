import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import zormackLogo from '@/assets/zormack_icon.svg';
import { useLanguage } from '@/contexts/LanguageContext';
import { useVisibleMenus } from '@/hooks/useMenus';
import { useCategories } from '@/hooks/useProducts';
import { SOCIAL_ICON_MAP } from '@/components/admin/SocialIconSelector';
import { useSiteContent } from '@/hooks/useSiteContent';
import { formatPhone, formatCNPJ, getWhatsAppLink } from '@/lib/formatters';

export default function Footer() {
  const { t } = useLanguage();
  const { data: footerLinks = [] } = useVisibleMenus('footer');
  const { data: socialLinks = [] } = useVisibleMenus('footer_social');
  const { data: legalLinks = [] } = useVisibleMenus('footer_legal');
  const { categories } = useCategories();
  const { getContent } = useSiteContent();

  // Get dynamic content from CMS (raw values)
  const rawPhone = getContent('contact_phone') || '41997169262';
  const rawEmail = getContent('contact_email') || 'contato@zormack.com.br';
  const rawAddress = getContent('contact_address') || 'Rua Ary Claudino Ziemer, 272';
  const rawAddressLine2 = getContent('contact_address_line2') || 'Pinheirinho - Curitiba, PR';
  const rawWhatsApp = getContent('contact_whatsapp') || '5541997169262';
  const rawCNPJ = getContent('company_cnpj') || '';

  // Apply formatting
  const contactPhone = formatPhone(rawPhone);
  const contactEmail = rawEmail;
  const contactAddress = rawAddress;
  const contactAddressLine2 = rawAddressLine2;
  const whatsAppLink = getWhatsAppLink(rawWhatsApp);
  const companyCNPJ = formatCNPJ(rawCNPJ);

  // Filter active categories
  const activeCategories = categories.filter(cat => cat.is_active);

  // Get icon component from stored icon_name
  const getSocialIcon = (iconName: string | null) => {
    if (iconName && SOCIAL_ICON_MAP[iconName]) {
      return SOCIAL_ICON_MAP[iconName];
    }
    return null;
  };

  return (
    <>
      {/* WhatsApp Floating Button */}
      {rawWhatsApp && (
        <a
          href={whatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          title="Fale conosco pelo WhatsApp"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </a>
      )}

      <footer className="bg-[#1A1A1A] border-t-4 border-[#FFC107]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-0 mb-4">
                <img
                  src={zormackLogo}
                  alt="Zormack Logo"
                  className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-[0_0_10px_rgba(255,193,7,0.9)] -mr-2 -mt-3"
                  style={{
                    filter: 'invert(72%) sepia(58%) saturate(1000%) hue-rotate(6deg) brightness(104%) contrast(101%)'
                  }}
                />
                <div className="flex flex-col justify-center">
                  <div className="text-white font-bold text-xl leading-tight drop-shadow-[0_0_5px_rgba(255,193,7,0.5)]">ZORMACK</div>
                  <div className="text-[#FFC107] text-sm font-semibold leading-tight drop-shadow-[0_0_5px_rgba(255,193,7,0.5)]">MÁQUINAS</div>
                </div>
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                {t('footer.description')}
              </p>
              <div className="flex items-center gap-2 mb-6">
                <div className="h-1 w-12 bg-[#FFC107]"></div>
                <span className="text-[#FFC107] font-semibold text-sm">{t('footer.since')}</span>
              </div>
              
              {/* Social Links */}
              {socialLinks.length > 0 && (
                <div className="flex items-center gap-4">
                  {socialLinks.map((social) => {
                    const Icon = getSocialIcon(social.icon_name);
                    if (!Icon) return null;
                    
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#3A3A3A] hover:bg-[#FFC107] p-3 rounded-lg transition-colors duration-300 group"
                        title={social.label}
                      >
                        <Icon className="w-5 h-5 text-[#FFC107] group-hover:text-[#1A1A1A] transition-colors duration-300" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-[#FFC107]"></div>
                {t('footer.sectors')}
              </h3>
              <ul className="space-y-2">
                {activeCategories.map((category) => (
                  <li key={category.id}>
                    <Link 
                      to={`/produtos/${category.slug}`} 
                      className="text-gray-400 hover:text-[#FFC107] transition-colors duration-300"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-[#FFC107]"></div>
                {t('footer.company')}
              </h3>
              <ul className="space-y-2">
                {footerLinks.length > 0 ? (
                  footerLinks.map((link) => (
                    <li key={link.id}>
                      {link.url.startsWith('http') ? (
                        <a 
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-[#FFC107] transition-colors duration-300"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link 
                          to={link.url} 
                          className="text-gray-400 hover:text-[#FFC107] transition-colors duration-300"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))
                ) : (
                  <>
                    <li><Link to="/sobre" className="text-gray-400 hover:text-[#FFC107] transition-colors duration-300">{t('footer.aboutUs')}</Link></li>
                    <li><Link to="/contato" className="text-gray-400 hover:text-[#FFC107] transition-colors duration-300">{t('footer.contact')}</Link></li>
                    <li><Link to="/trabalhe-conosco" className="text-gray-400 hover:text-[#FFC107] transition-colors duration-300">{t('footer.workWithUs')}</Link></li>
                  </>
                )}
              </ul>
            </div>
          </div>

          <div className="border-t border-[#3A3A3A] pt-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-[#3A3A3A] p-3 rounded-lg">
                  <Phone className="w-5 h-5 text-[#FFC107]" />
                </div>
                <div>
                  <div className="text-gray-500 text-sm">{t('contact.phone')}</div>
                  <div className="text-white font-semibold">{contactPhone}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#3A3A3A] p-3 rounded-lg">
                  <Mail className="w-5 h-5 text-[#FFC107]" />
                </div>
                <div>
                  <div className="text-gray-500 text-sm">{t('contact.email')}</div>
                  <div className="text-white font-semibold">{contactEmail}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#3A3A3A] p-3 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#FFC107]" />
                </div>
                <div>
                  <div className="text-gray-500 text-sm">{t('footer.location')}</div>
                  <div className="text-white font-semibold">{contactAddress}</div>
                  <div className="text-gray-400 text-sm">{contactAddressLine2}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#3A3A3A] pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-gray-500 text-sm">{t('footer.copyright')}</p>
                {companyCNPJ && (
                  <p className="text-gray-600 text-xs mt-1">CNPJ: {companyCNPJ}</p>
                )}
              </div>
              <div className="flex gap-6">
                {legalLinks.length > 0 ? (
                  legalLinks.map((link) => (
                    <Link 
                      key={link.id}
                      to={link.url} 
                      className="text-gray-500 hover:text-[#FFC107] text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ))
                ) : (
                  <>
                    <Link to="/politica-privacidade" className="text-gray-500 hover:text-[#FFC107] text-sm transition-colors duration-300">{t('footer.privacyPolicy')}</Link>
                    <Link to="/politica-cookies" className="text-gray-500 hover:text-[#FFC107] text-sm transition-colors duration-300">{t('footer.cookiePolicy')}</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0A0A0A] py-4">
          <div className="max-w-7xl mx-auto px-6 text-center space-y-2">
            <p className="text-gray-600 text-sm">
              {t('footer.tagline')}
            </p>
            <p className="text-gray-600 text-sm">
              {t('footer.developedBy')}{' '}
              <a 
                href="https://whzlabz.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#FFC107] hover:text-white transition-colors duration-300"
              >
                whz labz
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
