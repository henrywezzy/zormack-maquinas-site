import { Link } from 'react-router-dom';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProductCardProps {
  name: string;
  link: string;
  image?: string;
  icon: LucideIcon;
}

export default function ProductCard({ name, link, image, icon: Icon }: ProductCardProps) {
  const { t } = useLanguage();

  return (
    <Link 
      to={link}
      className="group bg-[#2A2A2A] border border-[#3A3A3A] hover:border-[#FFC107] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#FFC107]/10 block h-full flex flex-col"
    >
      {/* Image Area */}
      <div className="aspect-[4/3] bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A] flex items-center justify-center p-6 overflow-hidden border-b border-[#3A3A3A]">
        {image ? (
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="text-center">
            <Icon className="w-20 h-20 text-[#FFC107]/30 mx-auto" />
            <p className="text-gray-500 text-xs mt-2">{t('products.imagePlaceholder')}</p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 text-center flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-[#FFC107] transition-colors duration-300 mb-3 uppercase tracking-wide min-h-[3.5rem] flex items-center justify-center">
            {name}
          </h3>
          
          {/* Separator */}
          <div className="w-12 h-0.5 bg-[#FFC107] mx-auto mb-4"></div>
        </div>
        
        {/* Button */}
        <span className="inline-flex items-center justify-center gap-2 border-2 border-[#FFC107] text-[#FFC107] px-6 py-2.5 rounded-full font-semibold text-sm group-hover:bg-[#FFC107] group-hover:text-[#1A1A1A] transition-all duration-300">
          <ArrowRight className="w-4 h-4" />
          {t('products.viewDetails')}
        </span>
      </div>
    </Link>
  );
}
