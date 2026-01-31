import { TreeDeciduous } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function PassadorCola() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura de aplicação', values: ['600mm', '900mm', '1.200mm', '1.500mm'] },
    { label: 'Gramatura de cola', values: ['80-150 g/m²', '80-180 g/m²', '100-200 g/m²', '100-250 g/m²'] },
    { label: 'Velocidade de passagem', values: ['15 m/min', '20 m/min', '25 m/min', '30 m/min'] },
    { label: 'Espessura da peça', values: ['3-50mm', '3-60mm', '3-80mm', '3-100mm'] },
    { label: 'Número de rolos', values: ['2', '4', '4', '6'] },
    { label: 'Potência do motor', values: ['3 CV', '5 CV', '7.5 CV', '10 CV'] },
    { label: 'Peso do equipamento', values: ['450 kg', '650 kg', '850 kg', '1.100 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['1.5x1x1.3m', '1.8x1.3x1.4m', '2x1.5x1.5m', '2.2x1.8x1.6m'] },
  ];

  const features = [
    'Rolos de aplicação em borracha de alta durabilidade',
    'Sistema de controle de gramatura micrométrico',
    'Bandeja de cola com aquecimento para melhor viscosidade',
    'Raspadeiras de limpeza automática dos rolos',
    'Ajuste motorizado da altura de passagem',
    'Painel digital com memorização de receitas',
    'Sistema de recirculação de cola com filtro',
    'Proteções de segurança com sensor de presença',
  ];

  const optionals = [
    'Sistema de aplicação de cola UV',
    'Módulo de secagem por ar quente',
    'Dosador automático de cola',
    'Esteira de entrada e saída',
    'Sistema de limpeza automática dos rolos',
    'Controle de temperatura da cola por PID',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Passador de Cola em operação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Ajuste de gramatura', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Limpeza e manutenção', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={TreeDeciduous}
      productName={t('products.lumber.glueApplicator')}
      productDescription="O Passador de Cola Zormack garante aplicação uniforme e controlada de adesivos em chapas e painéis de madeira. Com sistema de ajuste micrométrico de gramatura e rolos de alta durabilidade, proporciona economia de cola e acabamento superior nas junções. Ideal para linhas de laminação e colagem de painéis."
      backLink="/produtos/moveleira"
      backLinkText={t('sectors.backToProducts')}
      categoryName={t('sectors.lumber')}
      specifications={specifications}
      features={features}
      optionals={optionals}
      images={images}
      videos={videos}
    />
  );
}
