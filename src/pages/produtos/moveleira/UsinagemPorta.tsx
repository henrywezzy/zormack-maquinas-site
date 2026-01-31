import { TreeDeciduous } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function UsinagemPorta() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura da porta', values: ['600-900mm', '600-1.000mm', '600-1.200mm', '600-1.400mm'] },
    { label: 'Altura da porta', values: ['1.800-2.200mm', '1.800-2.400mm', '1.800-2.600mm', '1.800-2.800mm'] },
    { label: 'Espessura da porta', values: ['30-45mm', '30-50mm', '30-55mm', '30-60mm'] },
    { label: 'Número de spindles', values: ['2', '3', '4', '6'] },
    { label: 'Rotação do spindle', values: ['18.000 rpm', '20.000 rpm', '24.000 rpm', '24.000 rpm'] },
    { label: 'Potência total', values: ['10 CV', '15 CV', '20 CV', '30 CV'] },
    { label: 'Peso do equipamento', values: ['1.500 kg', '2.000 kg', '2.800 kg', '3.500 kg'] },
    { label: 'Tempo de ciclo', values: ['45s', '35s', '28s', '22s'] },
  ];

  const features = [
    'Centro de usinagem CNC de alta velocidade',
    'Múltiplos spindles para operações simultâneas',
    'Sistema de fixação a vácuo com zonas programáveis',
    'Troca automática de ferramentas (ATC)',
    'Software CAD/CAM integrado para programação',
    'Mesa de trabalho com aspiração de pó',
    'Carenagem fechada com visores de segurança',
    'Sistema de lubrificação MQL ecológico',
  ];

  const optionals = [
    'Alimentador automático de portas',
    'Sistema de etiquetagem automática',
    'Módulo de furação para fechaduras',
    'Câmera de inspeção de qualidade',
    'Integração com linha de pintura',
    'Sistema de rastreabilidade RFID',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Usinagem de porta completa', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Troca automática de ferramentas', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Programação CAD/CAM', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={TreeDeciduous}
      productName={t('products.lumber.doorMachining')}
      productDescription="O Centro de Usinagem de Portas Zormack oferece automação completa no processamento de portas de madeira. Com tecnologia CNC multieixo e múltiplos spindles, executa todas as operações de fresagem, furação e rebaixamento em um único setup, garantindo precisão dimensional e alta produtividade."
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
