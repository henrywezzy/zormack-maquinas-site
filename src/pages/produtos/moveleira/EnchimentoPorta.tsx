import { TreeDeciduous } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function EnchimentoPorta() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura da porta', values: ['600-900mm', '600-1.000mm', '600-1.200mm', '600-1.400mm'] },
    { label: 'Altura da porta', values: ['1.800-2.200mm', '1.800-2.400mm', '1.800-2.600mm', '1.800-2.800mm'] },
    { label: 'Espessura do colmeia', values: ['20-35mm', '20-40mm', '25-45mm', '25-50mm'] },
    { label: 'Tipo de enchimento', values: ['Colmeia', 'Colmeia/Sarrafo', 'Múltiplo', 'Múltiplo'] },
    { label: 'Produção horária', values: ['60 portas', '80 portas', '100 portas', '120 portas'] },
    { label: 'Número de operadores', values: ['2', '2', '1', '1'] },
    { label: 'Potência instalada', values: ['5 CV', '7.5 CV', '10 CV', '15 CV'] },
    { label: 'Comprimento da linha', values: ['8m', '10m', '12m', '15m'] },
  ];

  const features = [
    'Sistema de alimentação automática de colmeias',
    'Mesa de montagem com guias de posicionamento',
    'Aplicador de cola com dosagem controlada',
    'Prensa de fechamento com pressão ajustável',
    'Esteira de acumulação para cura da cola',
    'Sistema de virada automática das portas',
    'Painel central com supervisório de produção',
    'Integração com linhas de usinagem e pintura',
  ];

  const optionals = [
    'Sistema de inserção de sarrafos',
    'Aplicação de reforços para fechaduras',
    'Célula robótica de montagem',
    'Sistema de controle de qualidade por visão',
    'Túnel de secagem acelerada',
    'Empilhador automático de portas prontas',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Linha de enchimento completa', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Inserção de colmeias', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Prensagem e cura', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={TreeDeciduous}
      productName={t('products.lumber.doorFilling')}
      productDescription="A Linha de Enchimento de Portas Zormack automatiza todo o processo de montagem interna de portas, desde a inserção de colmeias até a prensagem final. Com alta produtividade e precisão no posicionamento, garante a qualidade estrutural das portas e reduz significativamente a mão de obra necessária."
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
