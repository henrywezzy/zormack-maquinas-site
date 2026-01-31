import { TreeDeciduous } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Esquadrejadeira() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura de corte', values: ['1.200mm', '1.500mm', '1.800mm', '2.100mm'] },
    { label: 'Comprimento de corte', values: ['2.200mm', '2.500mm', '3.000mm', '3.200mm'] },
    { label: 'Espessura máxima', values: ['45mm', '55mm', '65mm', '80mm'] },
    { label: 'Diâmetro da serra', values: ['300mm', '350mm', '400mm', '450mm'] },
    { label: 'Rotação da serra', values: ['4.000 rpm', '4.500 rpm', '5.000 rpm', '5.500 rpm'] },
    { label: 'Potência do motor', values: ['5 CV', '7.5 CV', '10 CV', '12.5 CV'] },
    { label: 'Peso do equipamento', values: ['600 kg', '850 kg', '1.100 kg', '1.400 kg'] },
    { label: 'Tipo de inclinação', values: ['Manual', 'Manual', 'Motorizada', 'Motorizada'] },
  ];

  const features = [
    'Mesa de alumínio fundido com ranhuras em T',
    'Régua paralela de precisão com ajuste micrométrico',
    'Carro deslizante com guias lineares de alta precisão',
    'Serra inciadora para cortes sem lascamento',
    'Motor com partida suave e inversor de frequência',
    'Sistema de elevação e inclinação da serra',
    'Proteção articulada com coletor de pó',
    'Extensões de mesa com suportes telescópicos',
  ];

  const optionals = [
    'Mesa deslizante motorizada',
    'Laser de alinhamento do corte',
    'Display digital de medidas',
    'Kit de serras para diferentes materiais',
    'Sistema de exaustão integrado',
    'Batentes programáveis para cortes repetitivos',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Esquadrejadeira em operação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Ajustes de precisão', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Cortes em ângulo', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={TreeDeciduous}
      productName={t('products.lumber.doorSquaring')}
      productDescription="A Esquadrejadeira Zormack é projetada para cortes precisos e esquadros perfeitos em painéis de MDF, MDP e compensados. Com mesa de alumínio fundido e guias de alta precisão, garante acabamento impecável e repetibilidade dimensional. Essencial para marcenarias e indústrias moveleiras que exigem qualidade superior."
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
