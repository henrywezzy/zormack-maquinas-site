import { useParams, Link } from 'react-router-dom';
import { useCategories, useProductsByCategorySlug, useCategoryBySlug } from '@/hooks/useProducts';
import { Loader2, ChevronRight, Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

export default function DynamicCategoryPage() {
  const { categorySlug } = useParams();
  const { t } = useLanguage();
  const { data: category, isLoading: categoryLoading } = useCategoryBySlug(categorySlug || '');
  const { data: products = [], isLoading: productsLoading } = useProductsByCategorySlug(categorySlug || '');

  const isLoading = categoryLoading || productsLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#2A2A2A] flex items-center justify-center">
        <Navbar />
        <Loader2 className="h-12 w-12 animate-spin text-[#FFC107]" />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-[#2A2A2A]">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <Package className="h-16 w-16 text-[#FFC107]/50 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">{t('common.categoryNotFound')}</h1>
          <p className="text-gray-400">{t('common.categoryNotFoundDesc')}</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-8 bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Breadcrumb */}
          <ScrollReveal>
            <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8 flex-wrap">
              <Link to="/" className="hover:text-[#FFC107] transition-colors">
                {t('nav.home')}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/produtos" className="hover:text-[#FFC107] transition-colors">
                {t('nav.products')}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-[#FFC107]">{category.name}</span>
            </nav>
          </ScrollReveal>

          {/* Title */}
          <ScrollReveal delay={100}>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {category.name}
            </h1>
            <div className="w-24 h-1 bg-[#FFC107] mb-6"></div>
            {category.description && (
              <p className="text-gray-300 max-w-3xl">{category.description}</p>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 bg-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {products.length === 0 ? (
            <div className="text-center py-16">
              <Package className="h-16 w-16 text-[#FFC107]/30 mx-auto mb-4" />
              <p className="text-gray-400">{t('common.noProductsFound')}</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <ScrollReveal key={product.id} delay={index * 100}>
                  <Link
                    to={`/produtos/${categorySlug}/${product.slug}`}
                    className="group block bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl overflow-hidden hover:border-[#FFC107]/50 transition-all"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#2A2A2A]">
                      {product.hero_image_url ? (
                        <img
                          src={product.hero_image_url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="h-16 w-16 text-[#FFC107]/20" />
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-white group-hover:text-[#FFC107] transition-colors mb-2">
                        {product.name}
                      </h3>
                      {product.short_description && (
                        <p className="text-gray-400 text-sm line-clamp-2">
                          {product.short_description}
                        </p>
                      )}
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
