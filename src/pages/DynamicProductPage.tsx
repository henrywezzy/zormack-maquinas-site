import { useParams } from 'react-router-dom';
import { Package } from 'lucide-react';
import ProductPageTemplate from '@/components/ProductPageTemplate';
import { useProductBySlug } from '@/hooks/useProducts';
import { Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

export default function DynamicProductPage() {
  const { categorySlug, productSlug } = useParams();
  const { t } = useLanguage();
  const { data: product, isLoading, error } = useProductBySlug(productSlug || '');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#2A2A2A] flex items-center justify-center">
        <Navbar />
        <Loader2 className="h-12 w-12 animate-spin text-[#FFC107]" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#2A2A2A]">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <Package className="h-16 w-16 text-[#FFC107]/50 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Produto não encontrado</h1>
          <p className="text-gray-400">O produto que você está procurando não existe ou foi removido.</p>
        </div>
        <Footer />
      </div>
    );
  }

  // Build gallery images array - include hero + gallery
  const allImages = [
    ...(product.hero_image_url ? [product.hero_image_url] : []),
    ...(product.gallery_images || []),
  ];

  // Convert specifications to the format expected by ProductPageTemplate
  const specifications = product.specifications || [];

  return (
    <ProductPageTemplate
      icon={Package}
      productName={product.name}
      productDescription={product.full_description || product.short_description || ''}
      backLink={`/produtos/${categorySlug || ''}`}
      backLinkText={t('sectors.backToProducts')}
      categoryName={product.category?.name || 'Produtos'}
      specifications={specifications}
      specificationModels={product.specification_models || []}
      features={product.features || []}
      optionals={product.optionals || []}
      images={allImages}
      videos={[]}
      youtubeVideos={product.video_urls || []}
    />
  );
}
