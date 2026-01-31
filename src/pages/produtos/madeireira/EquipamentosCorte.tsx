import { CircleDot } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function EquipamentosCorte() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Diâmetro da serra', values: ['400mm', '500mm', '600mm', '700mm'] },
    { label: 'Altura de corte', values: ['150mm', '200mm', '250mm', '300mm'] },
    { label: 'Comprimento de corte', values: ['3m', '4.5m', '6m', '8m'] },
    { label: 'Velocidade de corte', values: ['40 m/s', '50 m/s', '60 m/s', '70 m/s'] },
    { label: 'Potência do motor', values: ['20 CV', '30 CV', '40 CV', '50 CV'] },
    { label: 'Sistema de avanço', values: ['Manual', 'Semi-auto', 'Automático', 'CNC'] },
    { label: 'Peso do equipamento', values: ['800 kg', '1.200 kg', '1.800 kg', '2.500 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['2x1.5x1.5m', '2.5x1.8x1.8m', '3x2x2m', '3.5x2.2x2.2m'] },
  ];

  const features = [
    'Estrutura em ferro fundido para máxima estabilidade',
    'Guias lineares de precisão para cortes retos',
    'Sistema de fixação rápida da peça',
    'Motor de alto torque com partida suave',
    'Proteção da serra com sistema de freio rápido',
    'Mesa de apoio com extensões ajustáveis',
    'Sistema de aspiração de pó integrado',
    'Iluminação LED na área de corte',
  ];

  const optionals = [
    'Dispositivo de corte angular ajustável',
    'Sistema de alimentação automática',
    'Laser de alinhamento para marcação',
    'Controlador CNC para cortes programados',
    'Bancada com rolos de apoio',
    'Kit de serras para diferentes materiais',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Equipamento de corte em ação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Troca de serra e ajustes', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Cortes especiais', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={CircleDot}
      productName={t('products.sawmill.cuttingEquipment')}
      productDescription="Os Equipamentos de Corte Zormack oferecem precisão e robustez para operações de desdobro e processamento de madeira. Com estrutura em ferro fundido e guias de precisão, garantem cortes limpos e dimensionalmente precisos. Disponíveis em versões manuais até CNC, atendem desde pequenas marcenarias até grandes indústrias madeireiras."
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
