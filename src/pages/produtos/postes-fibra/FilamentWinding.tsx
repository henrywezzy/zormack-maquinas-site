import { Antenna } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function FilamentWinding() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Comprimento do mandril', values: ['9m', '11m', '12m', '14m'] },
    { label: 'Diâmetro máximo', values: ['200mm', '250mm', '300mm', '400mm'] },
    { label: 'Número de eixos', values: ['2', '3', '4', '6'] },
    { label: 'Velocidade de enrolamento', values: ['15 m/min', '20 m/min', '25 m/min', '30 m/min'] },
    { label: 'Tensão da fibra', values: ['5-50N', '5-50N', '10-80N', '10-100N'] },
    { label: 'Potência total', values: ['15 CV', '20 CV', '30 CV', '40 CV'] },
    { label: 'Peso do equipamento', values: ['3.500 kg', '4.500 kg', '6.000 kg', '8.000 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['12x3x3m', '14x3.5x3.5m', '15x4x4m', '17x4.5x4.5m'] },
  ];

  const features = [
    'Sistema de controle CNC multieixo para padrões complexos',
    'Tensionamento automático da fibra com feedback em tempo real',
    'Banho de resina com controle de temperatura e viscosidade',
    'Software proprietário para programação de ângulos de enrolamento',
    'Sistema de aquecimento integrado para cura acelerada',
    'Cabeçote com múltiplos olhais para enrolamento simultâneo',
    'Estrutura modular para fácil expansão de capacidade',
    'Monitoramento remoto via IoT para manutenção preditiva',
  ];

  const optionals = [
    'Sistema de aplicação de gel coat automatizado',
    'Robô para troca automática de mandris',
    'Estufa de cura com controle de temperatura programável',
    'Sistema de corte de fibra integrado',
    'Módulo de enrolamento helicoidal avançado',
    'Software de simulação 3D de enrolamento',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Filament Winding - Processo de enrolamento', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Programação de padrões complexos', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Troca de mandril automatizada', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={Antenna}
      productName={t('products.fiber.filamentWinding')}
      productDescription="O sistema de Filament Winding Zormack representa o estado da arte na fabricação de postes de fibra PRFV. Com controle CNC multieixo e software proprietário, permite a criação de estruturas com resistência mecânica otimizada através de padrões de enrolamento precisos. A tecnologia garante repetibilidade e qualidade consistente em toda a produção."
      backLink="/produtos/postes-fibra"
      backLinkText={t('sectors.backToProducts')}
      categoryName={t('sectors.fiberPoles')}
      specifications={specifications}
      features={features}
      optionals={optionals}
      images={images}
      videos={videos}
    />
  );
}
