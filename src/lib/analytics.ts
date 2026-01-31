// Google Analytics 4 Integration
// ID de Medição: G-GN546DZNNQ

const GA_MEASUREMENT_ID = 'G-GN546DZNNQ';

// Verifica se o usuário consentiu com cookies de análise
export const hasAnalyticsConsent = (): boolean => {
  try {
    const consent = localStorage.getItem('cookie-consent');
    if (consent) {
      const parsed = JSON.parse(consent);
      return parsed.analytics === true && parsed.accepted === true;
    }
  } catch (e) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error reading cookie consent:', e);
    }
  }
  return false;
};

// Inicializa o Google Analytics
export const initializeGA = (): void => {
  if (!hasAnalyticsConsent()) {
    if (process.env.NODE_ENV === 'development') {
      console.log('Google Analytics: Aguardando consentimento do usuário');
    }
    return;
  }

  // Verifica se já foi inicializado
  if (window.gtag) {
    if (process.env.NODE_ENV === 'development') {
      console.log('Google Analytics: Já inicializado');
    }
    return;
  }

  // Adiciona o script do gtag.js
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Inicializa o gtag
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true, // LGPD compliance
    cookie_flags: 'SameSite=None;Secure',
  });

  if (process.env.NODE_ENV === 'development') {
    console.log('Google Analytics: Inicializado com sucesso');
  }
};

// Desativa o Google Analytics
export const disableGA = (): void => {
  // Seta a propriedade de opt-out
  const optOutProperty = `ga-disable-${GA_MEASUREMENT_ID}`;
  (window as unknown as Record<string, boolean>)[optOutProperty] = true;
  
  // Remove cookies do GA
  const cookies = document.cookie.split(';');
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim();
    const cookieName = cookie.split('=')[0];
    if (cookieName.startsWith('_ga') || cookieName.startsWith('_gid') || cookieName.startsWith('_gat')) {
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }
  }
  
  if (process.env.NODE_ENV === 'development') {
    console.log('Google Analytics: Desativado');
  }
};

// Rastreia uma pageview
export const trackPageView = (path: string, title?: string): void => {
  if (!hasAnalyticsConsent() || !window.gtag) return;
  
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: path,
    page_title: title,
  });
};

// Rastreia um evento customizado
export const trackEvent = (
  eventName: string,
  parameters?: Record<string, string | number | boolean>
): void => {
  if (!hasAnalyticsConsent() || !window.gtag) return;
  
  window.gtag('event', eventName, parameters);
};

// Rastreia eventos de formulário
export const trackFormSubmission = (formName: string): void => {
  trackEvent('form_submission', {
    form_name: formName,
  });
};

// Rastreia cliques em CTAs
export const trackCTAClick = (ctaName: string, location: string): void => {
  trackEvent('cta_click', {
    cta_name: ctaName,
    location: location,
  });
};

// Tipos globais para TypeScript
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}
