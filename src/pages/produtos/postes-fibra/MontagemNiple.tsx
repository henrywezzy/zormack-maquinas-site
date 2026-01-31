import { Antenna } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function MontagemNiple() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Comprimento do niple', values: ['300mm', '400mm', '500mm', '600mm'] },
    { label: 'Diâmetro do niple', values: ['50mm', '75mm', '100mm', '125mm'] },
    { label: 'Tempo de montagem', values: ['30s', '35s', '40s', '45s'] },
    { label: 'Capacidade/hora', values: ['80 un', '70 un', '60 un', '50 un'] },
    { label: 'Potência do motor', values: ['3 CV', '5 CV', '7.5 CV', '10 CV'] },
    { label: 'Tensão elétrica', values: ['220V', '380V', '440V', '440V'] },
    { label: 'Peso do equipamento', values: ['450 kg', '550 kg', '650 kg', '800 kg'] },
    { label: 'Dimensões (C x L x A)', values: ['2.0x1.0x1.5m', '2.2x1.1x1.6m', '2.4x1.2x1.7m', '2.6x1.3x1.8m'] },
  ];

  const features = [
    'Sistema pneumático de alta precisão para encaixe perfeito',
    'Mesa de trabalho com ajuste de altura ergonômico',
    'Gabaritos intercambiáveis para diferentes diâmetros',
    'Sistema de travamento automático durante a montagem',
    'Sensores de presença para segurança do operador',
    'Painel de controle digital com contador de produção',
    'Estrutura em aço carbono com pintura eletrostática',
    'Sistema de alimentação semi-automático de componentes',
  ];

  const optionals = [
    'Esteira de alimentação automática de niples',
    'Sistema de aplicação de adesivo estrutural',
    'Dispositivo de teste de pressão integrado',
    'Braço robótico para manipulação de peças',
    'Sistema de rastreabilidade com código de barras',
    'Exaustor com filtro para partículas',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Montagem de Niple - Processo completo', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Troca de gabaritos', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Manutenção preventiva', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={Antenna}
      productName={t('products.fiber.nippleAssembly')}
      productDescription="O equipamento de Montagem de Niple Zormack foi desenvolvido para garantir precisão e agilidade na união de componentes em postes de fibra PRFV. Com sistema pneumático de alta eficiência e gabaritos intercambiáveis, permite a montagem rápida e segura de diferentes tamanhos de niples, aumentando a produtividade e reduzindo o retrabalho."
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
