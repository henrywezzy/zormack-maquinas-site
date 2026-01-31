import { Wrench } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Automacao() {
  const { t } = useLanguage();

  const specifications = [
    { label: 'Tipo de projeto', values: ['Retrofit', 'Semi-automação', 'Automação completa', 'Indústria 4.0'] },
    { label: 'Tempo de implementação', values: ['2-4 semanas', '4-8 semanas', '8-16 semanas', '16-24 semanas'] },
    { label: 'Redução de mão de obra', values: ['20-30%', '30-50%', '50-70%', '70-90%'] },
    { label: 'Aumento de produtividade', values: ['15-25%', '25-40%', '40-60%', '60-100%'] },
    { label: 'ROI estimado', values: ['12-18 meses', '10-14 meses', '8-12 meses', '6-10 meses'] },
    { label: 'Nível de integração', values: ['Stand-alone', 'Células', 'Linha completa', 'Fábrica inteligente'] },
    { label: 'Suporte técnico', values: ['Remoto', 'Remoto + Presencial', 'Dedicado', 'Engenharia residente'] },
    { label: 'Garantia', values: ['12 meses', '18 meses', '24 meses', '36 meses'] },
  ];

  const features = [
    'Análise completa do processo produtivo atual',
    'Projeto customizado conforme necessidades específicas',
    'Integração de robôs industriais e colaborativos',
    'Sistemas de visão artificial e sensoriamento avançado',
    'CLPs e IHMs de última geração com IoT',
    'Software de supervisão e gestão de produção (MES)',
    'Treinamento completo da equipe operacional',
    'Suporte técnico especializado pós-implementação',
  ];

  const optionals = [
    'Consultoria em Indústria 4.0',
    'Integração com ERP existente',
    'Sistema de manutenção preditiva',
    'Dashboard de KPIs em tempo real',
    'Gêmeo digital da linha de produção',
    'Certificação e adequação às normas NR-12',
  ];

  const images = [
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
    '/placeholder.svg',
  ];

  const videos = [
    { thumbnail: '/placeholder.svg', title: 'Case de sucesso - Linha automatizada', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Integração robótica', url: '#' },
    { thumbnail: '/placeholder.svg', title: 'Sistema de supervisão', url: '#' },
  ];

  return (
    <ProductPageTemplate
      icon={Wrench}
      productName={t('products.special.automation')}
      productDescription="A Zormack desenvolve projetos de Automação Industrial sob medida para transformar sua operação. Nossa equipe de engenharia analisa seu processo atual e projeta soluções que integram robótica, visão artificial e sistemas de controle avançados, proporcionando ganhos significativos de produtividade, qualidade e redução de custos operacionais."
      backLink="/produtos/projetos-especiais"
      backLinkText={t('sectors.backToProducts')}
      categoryName={t('sectors.specialProjects')}
      specifications={specifications}
      features={features}
      optionals={optionals}
      images={images}
      videos={videos}
    />
  );
}
