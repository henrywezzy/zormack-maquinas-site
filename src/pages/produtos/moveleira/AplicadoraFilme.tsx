import { TreeDeciduous } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function AplicadoraFilme() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Largura máxima do palete', values: ['800mm', '1.000mm', '1.200mm', '1.400mm'] },
    { label: 'Altura máxima do palete', values: ['1.500mm', '1.800mm', '2.000mm', '2.200mm'] },
    { label: 'Velocidade de enrolamento', values: ['15 rpm', '18 rpm', '20 rpm', '25 rpm'] },
    { label: 'Largura do filme', values: ['450mm', '500mm', '500mm', '500mm'] },
    { label: 'Pré-estiramento', values: ['150%', '200%', '250%', '300%'] },
    { label: 'Ciclo de embalagem', values: ['90s', '75s', '60s', '45s'] },
    { label: 'Potência do motor', values: ['1.5 CV', '2 CV', '3 CV', '5 CV'] },
    { label: 'Peso do equipamento', values: ['280 kg', '350 kg', '450 kg', '600 kg'] },
  ];

  const features = [
    'Sistema de pré-estiramento motorizado para economia de filme',
    'Mesa giratória com rolamentos de alta carga',
    'Carro porta-bobina com elevação automática',
    'Painel de controle com programas pré-definidos',
    'Sensor de altura para ajuste automático',
    'Sistema de corte e fixação do filme automático',
    'Fotocélula para detecção do palete',
    'Rampa de acesso para transpaleteira',
  ];

  const optionals = [
    'Sistema de aplicação de filme superior',
    'Prensa de topo pneumática',
    'Esteira de entrada e saída',
    'Leitor de código de barras integrado',
    'Dispensador de cantoneiras',
    'Sistema de etiquetagem automática',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Envolvedora em ciclo completo', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Sistema de pré-estiramento', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Troca de bobina', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={TreeDeciduous}
      productName={t('products.lumber.stretchFilm')}
      productDescription="A Aplicadora de Filme Stretch Zormack automatiza o processo de embalagem de paletes na indústria moveleira. Com sistema de pré-estiramento avançado, proporciona economia de até 50% no consumo de filme, além de garantir embalagens uniformes e seguras para transporte e armazenamento."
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
