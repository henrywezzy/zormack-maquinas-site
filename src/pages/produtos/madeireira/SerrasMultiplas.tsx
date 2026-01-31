import { CircleDot } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function SerrasMultiplas() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura de corte', values: ['300mm', '400mm', '500mm', '600mm'] },
    { label: 'Altura de corte', values: ['100mm', '150mm', '200mm', '250mm'] },
    { label: 'Número de serras', values: ['4', '6', '8', '10'] },
    { label: 'Diâmetro das serras', values: ['350mm', '400mm', '450mm', '500mm'] },
    { label: 'Velocidade de avanço', values: ['15 m/min', '20 m/min', '25 m/min', '30 m/min'] },
    { label: 'Potência total', values: ['30 CV', '50 CV', '75 CV', '100 CV'] },
    { label: 'Peso do equipamento', values: ['2.500 kg', '3.500 kg', '4.500 kg', '6.000 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['3x2x2m', '3.5x2.2x2.2m', '4x2.5x2.5m', '4.5x3x3m'] },
  ];

  const features = [
    'Sistema de alinhamento a laser para cortes precisos',
    'Rolos de alimentação com ajuste de pressão automático',
    'Motores independentes para cada serra com inversor de frequência',
    'Sistema de aspiração de serragem integrado',
    'Painel CLP com interface touchscreen',
    'Ajuste automático de espessura das tábuas',
    'Estrutura em aço carbono com tratamento anticorrosivo',
    'Sistema de lubrificação centralizado automático',
  ];

  const optionals = [
    'Sistema de otimização de corte com scanner 3D',
    'Detector de metais na entrada',
    'Esteira de saída com separador de peças',
    'Sistema de afiação automática das serras',
    'Controle remoto via tablet',
    'Integração com sistema MES de produção',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Serra Múltipla em operação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Ajuste de espessuras', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Manutenção das serras', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={CircleDot}
      productName={t('products.sawmill.multipleSaws')}
      productDescription="As Serras Múltiplas Zormack são projetadas para maximizar o aproveitamento da madeira com cortes precisos e de alta velocidade. Com sistema de alinhamento a laser e motores independentes, garantem uniformidade nas tábuas e alta produtividade. Ideais para serrarias que buscam eficiência e qualidade no desdobro de toras."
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
