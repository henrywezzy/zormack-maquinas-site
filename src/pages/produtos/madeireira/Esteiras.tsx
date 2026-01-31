import { CircleDot } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Esteiras() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura útil', values: ['600mm', '800mm', '1.000mm', '1.200mm'] },
    { label: 'Comprimento', values: ['5m', '10m', '15m', '20m'] },
    { label: 'Capacidade de carga', values: ['500 kg/m', '800 kg/m', '1.000 kg/m', '1.500 kg/m'] },
    { label: 'Velocidade', values: ['10 m/min', '15 m/min', '20 m/min', '25 m/min'] },
    { label: 'Tipo de correia', values: ['Borracha', 'Borracha', 'Metálica', 'Metálica'] },
    { label: 'Potência do motor', values: ['3 CV', '5 CV', '7.5 CV', '10 CV'] },
    { label: 'Peso por metro', values: ['80 kg/m', '100 kg/m', '150 kg/m', '200 kg/m'] },
    { label: 'Inclinação máxima', values: ['15°', '18°', '20°', '22°'] },
  ];

  const features = [
    'Estrutura modular em aço galvanizado',
    'Correias de alta resistência à abrasão',
    'Roletes autoalinhantes de alta durabilidade',
    'Sistema de tensionamento automático',
    'Motor com inversor de frequência para ajuste de velocidade',
    'Raspadores de limpeza na correia de retorno',
    'Guias laterais ajustáveis para diferentes materiais',
    'Proteções de segurança conforme NR-12',
  ];

  const optionals = [
    'Detector de metais integrado',
    'Sistema de pesagem em movimento',
    'Cobertura para proteção contra intempéries',
    'Sensores de velocidade e deslizamento',
    'Sistema de desvio e distribuição',
    'Iluminação LED para operação noturna',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Esteira transportadora em operação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Instalação modular', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Manutenção preventiva', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={CircleDot}
      productName={t('products.sawmill.conveyors')}
      productDescription="As Esteiras Transportadoras Zormack são projetadas para o transporte eficiente de madeira em todas as etapas do processo produtivo. Com construção modular e materiais de alta durabilidade, garantem operação contínua e baixa manutenção. Disponíveis em diversas configurações para atender às necessidades específicas de cada serraria."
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
