import { TreeDeciduous } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function UsinagemDobradica() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura da porta', values: ['600-900mm', '600-1.000mm', '600-1.200mm', '600-1.400mm'] },
    { label: 'Altura da porta', values: ['1.800-2.200mm', '1.800-2.400mm', '1.800-2.600mm', '1.800-2.800mm'] },
    { label: 'Número de dobradiças', values: ['2-3', '2-4', '2-5', '2-6'] },
    { label: 'Diâmetro da fresa', values: ['35mm', '35mm', '35/40mm', '35/40/45mm'] },
    { label: 'Rotação do spindle', values: ['12.000 rpm', '15.000 rpm', '18.000 rpm', '20.000 rpm'] },
    { label: 'Tempo por dobradiça', values: ['8s', '6s', '5s', '4s'] },
    { label: 'Potência do motor', values: ['3 CV', '5 CV', '7.5 CV', '10 CV'] },
    { label: 'Peso do equipamento', values: ['450 kg', '650 kg', '850 kg', '1.100 kg'] },
  ];

  const features = [
    'Sistema de posicionamento CNC de alta precisão',
    'Spindle de alta rotação com baixa vibração',
    'Fixação pneumática rápida da porta',
    'Ajuste automático do número e posição das dobradiças',
    'Sensor de espessura para profundidade de corte',
    'Aspiração localizada com coletor de pó',
    'Interface touchscreen com biblioteca de padrões',
    'Estrutura rígida para acabamento perfeito',
  ];

  const optionals = [
    'Usinagem simultânea em ambos os lados',
    'Módulo para usinagem de fechadura',
    'Sistema de alimentação automática',
    'Câmera de verificação de posição',
    'Gravação de logo por fresagem',
    'Integração com sistema de etiquetagem',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Usinagem de dobradiças', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Setup e programação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Qualidade do acabamento', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={TreeDeciduous}
      productName={t('products.lumber.hingeHeadMachining')}
      productDescription="A Usinagem de Cabeça de Dobradiça Zormack executa fresagens precisas para encaixe perfeito das dobradiças em portas de madeira. Com sistema CNC e spindle de alta rotação, garante acabamento impecável e repetibilidade dimensional em toda a produção. Essencial para fábricas de portas que buscam qualidade e produtividade."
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
