import { Antenna } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function UsinagemNiple() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Diâmetro máximo do niple', values: ['75mm', '100mm', '125mm', '150mm'] },
    { label: 'Comprimento de usinagem', values: ['200mm', '300mm', '400mm', '500mm'] },
    { label: 'Rotação do spindle', values: ['1500 rpm', '2000 rpm', '2500 rpm', '3000 rpm'] },
    { label: 'Precisão dimensional', values: ['±0.1mm', '±0.1mm', '±0.05mm', '±0.05mm'] },
    { label: 'Potência do motor', values: ['5 CV', '7.5 CV', '10 CV', '15 CV'] },
    { label: 'Tensão elétrica', values: ['220V', '380V', '440V', '440V'] },
    { label: 'Peso do equipamento', values: ['800 kg', '1.000 kg', '1.200 kg', '1.500 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['2.5x1.2x1.8m', '2.8x1.4x2.0m', '3.0x1.5x2.1m', '3.2x1.6x2.2m'] },
  ];

  const features = [
    'Torno CNC com controle numérico de alta precisão',
    'Sistema de refrigeração por névoa para maior vida útil da ferramenta',
    'Castanha autocentrante para fixação rápida',
    'Barramento temperado e retificado para máxima precisão',
    'Painel touchscreen com programação simplificada',
    'Sistema de medição automática com apalpador',
    'Carenagem de proteção com intertravamento de segurança',
    'Coletor de cavacos integrado com transporte automático',
  ];

  const optionals = [
    'Alimentador automático de peças',
    'Sistema de troca automática de ferramentas',
    'Medição dimensional in-process',
    'Software de gestão de produção integrado',
    'Sistema de lubrificação mínima (MQL)',
    'Câmera de inspeção visual',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Usinagem CNC de niple em operação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Setup e programação', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Controle de qualidade dimensional', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={Antenna}
      productName={t('products.fiber.nippleMachining')}
      productDescription="A Usinagem de Niple Zormack oferece precisão micrométrica no acabamento de componentes para postes de fibra PRFV. Com tecnologia CNC de última geração, o equipamento garante repetibilidade e qualidade superior, reduzindo refugos e otimizando o processo produtivo. Ideal para indústrias que exigem alto padrão de acabamento."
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
