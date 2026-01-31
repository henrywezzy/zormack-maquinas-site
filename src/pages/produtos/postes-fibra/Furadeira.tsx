import { Antenna } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Furadeira() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Comprimento máximo do poste', values: ['9m', '11m', '12m', '14m'] },
    { label: 'Diâmetro do furo', values: ['8-25mm', '8-32mm', '8-40mm', '8-50mm'] },
    { label: 'Número de fusos', values: ['2', '4', '6', '8'] },
    { label: 'Rotação dos fusos', values: ['1500 rpm', '2000 rpm', '2500 rpm', '3000 rpm'] },
    { label: 'Avanço automático', values: ['Sim', 'Sim', 'Sim', 'Sim'] },
    { label: 'Potência do motor', values: ['5 CV', '7.5 CV', '10 CV', '15 CV'] },
    { label: 'Peso do equipamento', values: ['1.200 kg', '1.600 kg', '2.000 kg', '2.500 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['4x2x2m', '5x2.2x2.2m', '6x2.5x2.5m', '7x3x3m'] },
  ];

  const features = [
    'Sistema de posicionamento automático por laser',
    'Fusos com avanço pneumático controlado',
    'Mesa rotativa para furação em múltiplos ângulos',
    'Sistema de aspiração de pó de fibra integrado',
    'Painel CLP com receitas pré-programadas',
    'Sensores de profundidade para furação precisa',
    'Sistema de refrigeração das brocas por ar comprimido',
    'Estrutura robusta para operação contínua',
  ];

  const optionals = [
    'Sistema de medição de posição por encoder',
    'Troca automática de brocas',
    'Câmera de visão para posicionamento de furos',
    'Sistema de marcação a laser',
    'Esteira de entrada e saída de postes',
    'Software de programação offline',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Furadeira em operação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Setup para diferentes diâmetros', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Sistema de aspiração', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={Antenna}
      productName={t('products.fiber.drill')}
      productDescription="A Furadeira para Postes Zormack oferece precisão e velocidade na execução de furos em postes de fibra PRFV. Com sistema de posicionamento a laser e múltiplos fusos, permite a furação simultânea em diferentes posições, reduzindo drasticamente o tempo de ciclo. O sistema de aspiração integrado garante um ambiente de trabalho limpo e seguro."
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
