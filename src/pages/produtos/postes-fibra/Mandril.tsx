import { Antenna } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Mandril() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Comprimento do mandril', values: ['9m', '11m', '12m', '14m'] },
    { label: 'Diâmetro base', values: ['150mm', '180mm', '200mm', '250mm'] },
    { label: 'Diâmetro topo', values: ['80mm', '100mm', '120mm', '140mm'] },
    { label: 'Conicidade', values: ['1:75', '1:75', '1:80', '1:80'] },
    { label: 'Material', values: ['Aço SAE 1045', 'Aço SAE 1045', 'Aço SAE 4140', 'Aço SAE 4140'] },
    { label: 'Acabamento superficial', values: ['Cromado', 'Cromado', 'Cromado', 'Cromado'] },
    { label: 'Peso aproximado', values: ['180 kg', '250 kg', '320 kg', '450 kg'] },
    { label: 'Vida útil estimada', values: ['5.000 ciclos', '5.000 ciclos', '7.000 ciclos', '7.000 ciclos'] },
  ];

  const features = [
    'Construção em aço especial com tratamento térmico',
    'Acabamento cromado duro para fácil desmolde',
    'Geometria cônica de alta precisão',
    'Sistema de fixação rápida nas extremidades',
    'Superfície polida com rugosidade controlada',
    'Balanceamento dinâmico para alta rotação',
    'Marcações de referência para posicionamento',
    'Projeto customizado conforme especificação do cliente',
  ];

  const optionals = [
    'Revestimento antiaderente especial',
    'Sistema de aquecimento interno',
    'Sensores de temperatura integrados',
    'Anéis de vedação para gel coat',
    'Kit de manutenção e polimento',
    'Certificado de calibração dimensional',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Mandril - Especificações técnicas', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Processo de cromagem', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Cuidados e manutenção', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={Antenna}
      productName={t('products.fiber.mandrel')}
      productDescription="Os Mandris Zormack são fabricados com precisão micrométrica para garantir a qualidade dimensional dos postes de fibra PRFV. Construídos em aço especial com tratamento térmico e acabamento cromado duro, oferecem excelente desmolde e longa vida útil. Cada mandril é projetado sob medida para atender às especificações exatas do cliente."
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
