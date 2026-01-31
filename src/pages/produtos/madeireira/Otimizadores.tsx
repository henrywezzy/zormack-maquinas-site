import { CircleDot } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Otimizadores() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Comprimento de leitura', values: ['3m', '4.5m', '6m', '8m'] },
    { label: 'Velocidade de escaneamento', values: ['120 m/min', '150 m/min', '180 m/min', '200 m/min'] },
    { label: 'Resolução do scanner', values: ['1mm', '0.5mm', '0.5mm', '0.25mm'] },
    { label: 'Número de câmeras', values: ['4', '6', '8', '12'] },
    { label: 'Tipos de defeitos detectados', values: ['5', '8', '12', '15'] },
    { label: 'Taxa de otimização', values: ['8-12%', '10-15%', '12-18%', '15-22%'] },
    { label: 'Processador', values: ['i5', 'i7', 'i9', 'Xeon'] },
    { label: 'Interface', values: ['Touchscreen 15"', 'Touchscreen 17"', 'Touchscreen 21"', 'Touchscreen 24"'] },
  ];

  const features = [
    'Sistema de visão artificial com câmeras de alta resolução',
    'Algoritmos de IA para detecção de defeitos em tempo real',
    'Software de otimização de corte com múltiplos critérios',
    'Integração com serras e destopadeiras automatizadas',
    'Banco de dados de receitas e histórico de produção',
    'Relatórios de rendimento e aproveitamento',
    'Interface intuitiva com visualização 3D das peças',
    'Conexão em rede para gestão centralizada',
  ];

  const optionals = [
    'Módulo de classificação por qualidade',
    'Sistema de marcação a laser nas peças',
    'Integração com ERP da empresa',
    'Câmeras adicionais para defeitos internos',
    'Módulo de rastreabilidade por QR Code',
    'Suporte técnico remoto 24/7',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Otimizador em funcionamento', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Detecção de defeitos por IA', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Configuração de parâmetros', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={CircleDot}
      productName={t('products.sawmill.optimizers')}
      productDescription="Os Otimizadores de Corte Zormack utilizam tecnologia de visão artificial e inteligência artificial para maximizar o aproveitamento da madeira. Com detecção automática de defeitos e algoritmos de otimização avançados, garantem ganhos significativos de rendimento e qualidade, reduzindo desperdícios e aumentando a lucratividade da operação."
      backLink="/produtos/madeireira"
      backLinkText={t('sectors.backToProducts')}
      categoryName={t('sectors.sawmills')}
      specifications={specifications}
      features={features}
      optionals={optionals}
      images={images}
      videos={videos}
    />
  );
}
