import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initializeGA, trackPageView, hasAnalyticsConsent } from '@/lib/analytics';

export function useAnalytics() {
  const location = useLocation();

  // Inicializa o GA quando o componente monta (se houver consentimento)
  useEffect(() => {
    if (hasAnalyticsConsent()) {
      initializeGA();
    }

    // Listener para mudanças no consentimento
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'cookie-consent') {
        if (hasAnalyticsConsent()) {
          initializeGA();
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Rastreia pageviews quando a rota muda
  useEffect(() => {
    if (hasAnalyticsConsent()) {
      // Pequeno delay para garantir que o título da página foi atualizado
      const timer = setTimeout(() => {
        trackPageView(location.pathname, document.title);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);
}

export default useAnalytics;
