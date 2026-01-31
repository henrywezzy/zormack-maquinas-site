import { useAnalytics } from '@/hooks/useAnalytics';

// Componente wrapper que inicializa e rastreia analytics
export default function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useAnalytics();
  return <>{children}</>;
}
