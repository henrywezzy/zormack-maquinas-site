import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Play, ZoomIn } from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import ImageLightbox from '@/components/ImageLightbox';
import { useLanguage } from '@/contexts/LanguageContext';

interface SpecificationRow {
  label: string;
  values: string[];
}

interface ProductPageTemplateProps {
  icon: LucideIcon;
  productName: string;
  productDescription: string;
  backLink: string;
  backLinkText: string;
  categoryName: string;
  specifications?: SpecificationRow[];
  specificationModels?: string[];
  features?: string[];
  optionals?: string[];
  images?: string[];
  videos?: { thumbnail: string; title: string; url?: string }[];
  youtubeVideos?: string[];
}

export default function ProductPageTemplate({
  icon: Icon,
  productName,
  productDescription,
  backLink,
  backLinkText,
  categoryName,
  specifications = [],
  specificationModels = [],
  features = [],
  optionals = [],
  images = [],
  videos = [],
  youtubeVideos = [],
}: ProductPageTemplateProps) {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  // Placeholder images if none provided
  const displayImages = images.length > 0 ? images : [];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setIsLightboxOpen(true);
  };

  // Helper to get YouTube video ID
  const getYouTubeVideoId = (url: string) => {
    const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  // Helper to get YouTube thumbnail
  const getYouTubeThumbnail = (url: string) => {
    const videoId = getYouTubeVideoId(url);
    return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : '';
  };

  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />

      {/* Hero Section with Breadcrumb */}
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
              <Link to={backLink} className="hover:text-[#FFC107] transition-colors">
                {categoryName}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-[#FFC107]">{productName}</span>
            </nav>
          </ScrollReveal>
          
          {/* Title */}
          <ScrollReveal delay={100}>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {productName}
            </h1>
            <div className="w-24 h-1 bg-[#FFC107]"></div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content - Image + Features Side by Side */}
      <section className="py-6 md:py-10 bg-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Left Column - Gallery */}
            <ScrollReveal>
              <div className="space-y-3">
                {/* Main Image */}
                <div 
                  className="bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A] border border-[#3A3A3A] rounded-xl overflow-hidden aspect-[4/3] flex items-center justify-center relative group cursor-pointer"
                  onClick={() => displayImages.length > 0 && openLightbox(selectedImage)}
                >
                  {displayImages.length > 0 ? (
                    <>
                      <img 
                        src={displayImages[selectedImage]} 
                        alt={productName}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Zoom overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="bg-[#FFC107] p-2 rounded-full transform scale-0 group-hover:scale-100 transition-transform">
                          <ZoomIn className="w-5 h-5 text-[#1A1A1A]" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-6">
                      <Icon className="w-24 h-24 text-[#FFC107]/20 mx-auto mb-3" />
                      <p className="text-gray-500 text-sm">{t('products.imagePlaceholder')}</p>
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {displayImages.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {displayImages.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImage === index 
                            ? 'border-[#FFC107]' 
                            : 'border-[#3A3A3A] hover:border-[#FFC107]/50'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* Right Column - Features Card */}
            {features.length > 0 && (
              <ScrollReveal delay={100}>
                <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-5 h-full flex flex-col">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-6 bg-[#FFC107] rounded-full"></div>
                    <h2 className="text-lg font-bold text-white">
                      {t('products.features')}
                    </h2>
                  </div>
                  
                  <div className="space-y-2 flex-1 overflow-y-auto max-h-[320px] pr-1 custom-scrollbar">
                    {features.map((feature, index) => (
                      <div 
                        key={index} 
                        className="flex items-start gap-2 py-2 border-b border-[#3A3A3A]/50 last:border-0"
                      >
                        <div className="bg-[#FFC107] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-[#1A1A1A]" />
                        </div>
                        <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA inside card */}
                  <div className="mt-4 pt-4 border-t border-[#3A3A3A]">
                    <Link 
                      to="/contato" 
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300"
                    >
                      {t('sectors.requestQuote')}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Description below image */}
          <ScrollReveal delay={150}>
            <div className="mt-6 bg-[#1A1A1A]/50 border border-[#3A3A3A]/50 rounded-xl p-5">
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                {productDescription}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Specifications Table */}
      {specifications.length > 0 && (
        <section className="py-8 md:py-12 bg-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <ScrollReveal>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-[#FFC107] rounded-full"></div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  {t('products.specifications')}
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="overflow-x-auto rounded-xl border border-[#3A3A3A]">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#FFC107]">
                      <th className="text-left p-3 text-[#1A1A1A] font-semibold uppercase text-xs">
                        {t('products.specifications')}
                      </th>
                      {specificationModels.map((model, index) => (
                        <th key={index} className="text-center p-3 text-[#1A1A1A] font-semibold uppercase text-xs">
                          {model}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {specifications.map((spec, index) => (
                      <tr 
                        key={index} 
                        className={`border-b border-[#3A3A3A]/50 ${
                          index % 2 === 0 ? 'bg-[#2A2A2A]' : 'bg-[#252525]'
                        }`}
                      >
                        <td className="p-3 text-gray-300 font-medium text-sm">{spec.label}</td>
                        {spec.values.map((value, vIndex) => (
                          <td key={vIndex} className="p-3 text-center text-gray-400 text-sm">
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Optionals - Before Videos */}
      {optionals.length > 0 && (
        <section className="py-8 md:py-12 bg-[#2A2A2A]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <ScrollReveal>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-1 h-6 bg-[#FFC107] rounded-full"></div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  {t('products.optionals')}
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {optionals.map((optional, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 px-4 py-2.5 bg-[#1A1A1A] border border-[#3A3A3A] rounded-lg text-gray-300 text-sm"
                  >
                    <span className="w-2 h-2 bg-[#FFC107] rounded-full flex-shrink-0"></span>
                    {optional}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* YouTube Videos Section - Smaller Cards */}
      {youtubeVideos.length > 0 && (
        <section className="py-8 md:py-12 bg-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <ScrollReveal>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-[#FFC107] rounded-full"></div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  {t('products.videos')}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {youtubeVideos.map((videoUrl, index) => {
                const videoId = getYouTubeVideoId(videoUrl);
                const isPlaying = playingVideo === videoId;
                
                return (
                  <ScrollReveal key={index} delay={index * 50}>
                    <div className="group relative bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg overflow-hidden hover:border-[#FFC107]/50 transition-all">
                      <div className="aspect-video relative overflow-hidden">
                        {isPlaying && videoId ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                            title={`Vídeo ${index + 1}`}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <>
                            <img 
                              src={getYouTubeThumbnail(videoUrl)} 
                              alt={`Vídeo ${index + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <button
                              onClick={() => setPlayingVideo(videoId)}
                              className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer"
                            >
                              <div className="w-10 h-10 bg-[#FFC107] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Play className="w-5 h-5 text-[#1A1A1A] ml-0.5" fill="currentColor" />
                              </div>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA - Compact */}
      <section className="py-10 md:py-14 bg-gradient-to-b from-[#2A2A2A] to-[#1A1A1A]">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-6 md:p-8">
              <Icon className="w-12 h-12 text-[#FFC107] mx-auto mb-4" />
              <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
                {t('products.ctaTitle')}
              </h2>
              <p className="text-gray-400 text-sm mb-6 max-w-xl mx-auto">
                {t('products.ctaSubtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link 
                  to="/contato" 
                  className="inline-flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300"
                >
                  {t('sectors.requestQuote')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link 
                  to={backLink}
                  className="inline-flex items-center justify-center gap-2 border border-[#FFC107] text-[#FFC107] hover:bg-[#FFC107] hover:text-[#1A1A1A] px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {backLinkText}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Lightbox */}
      <ImageLightbox
        images={displayImages}
        currentIndex={selectedImage}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onNavigate={setSelectedImage}
        productName={productName}
      />

      <Footer />
    </div>
  );
}
