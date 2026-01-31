import { TreeDeciduous } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function MesaElevadora() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Capacidade de carga', values: ['1.000 kg', '2.000 kg', '3.000 kg', '5.000 kg'] },
    { label: 'Dimensões da plataforma', values: ['1.2x1.0m', '1.5x1.2m', '2.0x1.5m', '2.5x1.8m'] },
    { label: 'Altura mínima', values: ['200mm', '250mm', '300mm', '350mm'] },
    { label: 'Altura máxima', values: ['1.000mm', '1.200mm', '1.500mm', '1.800mm'] },
    { label: 'Velocidade de elevação', values: ['8 s', '10 s', '12 s', '15 s'] },
    { label: 'Potência hidráulica', values: ['3 CV', '5 CV', '7.5 CV', '10 CV'] },
    { label: 'Peso do equipamento', values: ['350 kg', '500 kg', '750 kg', '1.000 kg'] },
    { label: 'Tipo de acionamento', values: ['Pedal', 'Pedal/Botão', 'Botão', 'Automático'] },
  ];

  const features = [
    'Estrutura em aço carbono com pintura eletrostática',
    'Sistema hidráulico com vedações de alta durabilidade',
    'Plataforma antiderrapante com bordas de proteção',
    'Válvulas de segurança contra queda',
    'Sensor de sobrecarga com alarme visual',
    'Sistema de nivelamento automático da carga',
    'Acionamento ergonômico por pedal ou botoeira',
    'Compatível com transpaleteiras e empilhadeiras',
  ];

  const optionals = [
    'Plataforma giratória 360°',
    'Inclinação ajustável da mesa',
    'Grade de proteção lateral',
    'Sistema de rolos na plataforma',
    'Controle remoto sem fio',
    'Instalação em fosso (embutida)',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Mesa Elevadora em funcionamento', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Teste de carga', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Instalação e nivelamento', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={TreeDeciduous}
      productName={t('products.lumber.hydraulicTable')}
      productDescription="A Mesa Elevadora Hidráulica Zormack proporciona ergonomia e eficiência na movimentação de cargas na indústria moveleira. Com sistema hidráulico robusto e recursos de segurança avançados, permite o posicionamento preciso de materiais na altura ideal de trabalho, reduzindo esforços e aumentando a produtividade dos operadores."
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
