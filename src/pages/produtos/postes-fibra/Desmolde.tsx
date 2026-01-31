import { Antenna } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Desmolde() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Comprimento do poste', values: ['9m', '11m', '12m', '14m'] },
    { label: 'Diâmetro máximo', values: ['150mm', '180mm', '200mm', '250mm'] },
    { label: 'Força de extração', values: ['5 ton', '8 ton', '10 ton', '15 ton'] },
    { label: 'Tempo de ciclo', values: ['45s', '50s', '55s', '60s'] },
    { label: 'Potência do motor', values: ['7.5 CV', '10 CV', '12.5 CV', '15 CV'] },
    { label: 'Tensão elétrica', values: ['220V', '380V', '440V', '440V'] },
    { label: 'Peso do equipamento', values: ['1.200 kg', '1.500 kg', '1.800 kg', '2.200 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['3.5x1.2x2.0m', '4.0x1.4x2.2m', '4.5x1.6x2.4m', '5.0x1.8x2.6m'] },
  ];

  const features = [
    'Sistema hidráulico de alta precisão para extração suave e controlada',
    'Estrutura em aço carbono com tratamento anticorrosivo',
    'Painel de comando CLP com interface touchscreen intuitiva',
    'Sensores de posicionamento para alinhamento automático do mandril',
    'Sistema de segurança com cortina de luz e botões de emergência',
    'Cilindros hidráulicos de dupla ação com vedação de alta durabilidade',
    'Base niveladora com ajuste micrométrico para diferentes ângulos',
    'Sistema de lubrificação automática dos componentes móveis',
  ];

  const optionals = [
    'Sistema de transporte automático do poste desmoldado',
    'Esteira de saída com rolos motorizados',
    'Sistema de aplicação de desmoldante automatizado',
    'Contador digital de ciclos com registro em nuvem',
    'Kit de adaptadores para diferentes diâmetros de mandril',
    'Sistema de exaustão e filtragem de partículas',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Desmolde em operação - Visão geral', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Processo de extração do poste', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Manutenção preventiva', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={Antenna}
      productName={t('products.fiber.demolding')}
      productDescription="O equipamento de Desmolde Zormack é projetado para a extração eficiente e segura de postes de fibra de vidro PRFV dos mandris de produção. Com sistema hidráulico de alta precisão, garante a integridade do produto final e maximiza a produtividade da linha de fabricação. Ideal para indústrias que buscam automação e qualidade no processo de desmoldagem."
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
