import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X, Settings, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { initializeGA, disableGA } from '@/lib/analytics';
import { useLanguage } from '@/contexts/LanguageContext';

type CookiePreferences = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  accepted: boolean;
  timestamp: number;
};

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  accepted: false,
  timestamp: 0,
};

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);
  const { t } = useLanguage();

  useEffect(() => {
    const savedConsent = localStorage.getItem('cookie-consent');
    if (savedConsent) {
      const parsed = JSON.parse(savedConsent) as CookiePreferences;
      const oneYearInMs = 365 * 24 * 60 * 60 * 1000;
      if (Date.now() - parsed.timestamp < oneYearInMs && parsed.accepted) {
        setPreferences(parsed);
        applyCookiePreferences(parsed);
        return;
      }
    }
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const applyCookiePreferences = (prefs: CookiePreferences) => {
    if (prefs.analytics) {
      initializeGA();
      console.log('Analytics cookies enabled - Google Analytics initialized');
    } else {
      disableGA();
      console.log('Analytics cookies disabled');
    }
    
    if (prefs.marketing) {
      console.log('Marketing cookies enabled');
    } else {
      console.log('Marketing cookies disabled');
    }
  };

  const savePreferences = (prefs: CookiePreferences) => {
    const updatedPrefs = { ...prefs, accepted: true, timestamp: Date.now() };
    localStorage.setItem('cookie-consent', JSON.stringify(updatedPrefs));
    setPreferences(updatedPrefs);
    applyCookiePreferences(updatedPrefs);
    setIsVisible(false);
    setShowSettings(false);
  };

  const acceptAll = () => {
    savePreferences({
      necessary: true,
      analytics: true,
      marketing: true,
      accepted: true,
      timestamp: Date.now(),
    });
  };

  const acceptNecessary = () => {
    savePreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      accepted: true,
      timestamp: Date.now(),
    });
  };

  const saveCustomPreferences = () => {
    savePreferences(preferences);
  };

  if (!isVisible) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-[9998] backdrop-blur-sm"
        onClick={() => {}}
      />

      <div className="fixed bottom-0 left-0 right-0 z-[9999] p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-2xl shadow-2xl overflow-hidden">
            
            {!showSettings ? (
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#FFC107]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Cookie className="w-6 h-6 text-[#FFC107]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {t('cookies.title')}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {t('cookies.description')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={acceptAll}
                    className="flex-1 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] font-bold py-3"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    {t('cookies.acceptAll')}
                  </Button>
                  <Button
                    onClick={acceptNecessary}
                    variant="outline"
                    className="flex-1 border-[#3A3A3A] text-white hover:bg-[#2A2A2A] hover:text-white py-3"
                  >
                    {t('cookies.acceptNecessary')}
                  </Button>
                  <Button
                    onClick={() => setShowSettings(true)}
                    variant="ghost"
                    className="flex-1 text-gray-400 hover:text-white hover:bg-[#2A2A2A] py-3"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    {t('cookies.settings')}
                  </Button>
                </div>

                <div className="mt-4 text-center">
                  <Link 
                    to="/politica-cookies" 
                    className="text-[#FFC107] text-sm hover:underline"
                  >
                    {t('cookies.learnMore')}
                  </Link>
                </div>
              </div>
            ) : (
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#FFC107]" />
                    {t('cookies.preferencesTitle')}
                  </h3>
                  <button 
                    onClick={() => setShowSettings(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="bg-[#2A2A2A] rounded-xl p-4 border border-[#3A3A3A]">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold">{t('cookies.necessary')}</h4>
                      <div className="bg-[#FFC107]/20 text-[#FFC107] text-xs font-bold px-3 py-1 rounded-full">
                        {t('cookies.alwaysActive')}
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm">
                      {t('cookies.necessaryDesc')}
                    </p>
                  </div>

                  <div className="bg-[#2A2A2A] rounded-xl p-4 border border-[#3A3A3A]">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold">{t('cookies.analytics')}</h4>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.analytics}
                          onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-[#3A3A3A] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FFC107]"></div>
                      </label>
                    </div>
                    <p className="text-gray-400 text-sm">
                      {t('cookies.analyticsDesc')}
                    </p>
                  </div>

                  <div className="bg-[#2A2A2A] rounded-xl p-4 border border-[#3A3A3A]">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold">{t('cookies.marketing')}</h4>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.marketing}
                          onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-[#3A3A3A] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FFC107]"></div>
                      </label>
                    </div>
                    <p className="text-gray-400 text-sm">
                      {t('cookies.marketingDesc')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={saveCustomPreferences}
                    className="flex-1 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] font-bold py-3"
                  >
                    {t('cookies.savePreferences')}
                  </Button>
                  <Button
                    onClick={acceptAll}
                    variant="outline"
                    className="flex-1 border-[#3A3A3A] text-white hover:bg-[#2A2A2A] hover:text-white py-3"
                  >
                    {t('cookies.acceptAll')}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
