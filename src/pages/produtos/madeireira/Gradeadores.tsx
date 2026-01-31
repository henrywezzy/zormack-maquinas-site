import { CircleDot } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Gradeadores() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura de trabalho', values: ['1.200mm', '1.500mm', '1.800mm', '2.100mm'] },
    { label: 'Capacidade de toras', values: ['Ø 150-400mm', 'Ø 150-500mm', 'Ø 200-600mm', 'Ø 200-800mm'] },
    { label: 'Velocidade de gradeamento', values: ['8 toras/min', '10 toras/min', '12 toras/min', '15 toras/min'] },
    { label: 'Número de garras', values: ['4', '6', '8', '10'] },
    { label: 'Potência hidráulica', values: ['15 CV', '20 CV', '30 CV', '40 CV'] },
    { label: 'Tensão elétrica', values: ['220V', '380V', '440V', '440V'] },
    { label: 'Peso do equipamento', values: ['1.800 kg', '2.500 kg', '3.200 kg', '4.000 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['3x1.5x1.8m', '3.5x1.8x2m', '4x2x2.2m', '4.5x2.2x2.5m'] },
  ];

  const features = [
    'Sistema hidráulico de alta pressão para garras robustas',
    'Garras com revestimento antiderrapante intercambiável',
    'Mesa de recepção com rolos motorizados',
    'Sensor de presença para acionamento automático',
    'Estrutura reforçada para operação pesada contínua',
    'Sistema de alinhamento automático de toras',
    'Painel de controle com contador de produção',
    'Proteções de segurança com intertravamento',
  ];

  const optionals = [
    'Sistema de classificação por diâmetro',
    'Esteira de alimentação integrada',
    'Descascador de toras acoplado',
    'Sistema de lavagem de toras',
    'Balança integrada para pesagem',
    'Câmera de monitoramento remoto',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Gradeador Compacto em ação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Classificação de toras', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Manutenção das garras', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={CircleDot}
      productName={t('products.sawmill.compactGraders')}
      productDescription="Os Gradeadores Compactos Zormack oferecem solução eficiente para a organização e classificação de toras na entrada da serraria. Com sistema hidráulico robusto e garras antiderrapantes, garantem movimentação segura e rápida das toras, otimizando o fluxo de produção e reduzindo o tempo de preparação do material."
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
