import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslatedField, getTranslatedArrayField } from '@/lib/getTranslation';
import { translateTexts, buildTranslationObject, buildArrayTranslationObject } from '@/hooks/useTranslation';
import type { Json } from '@/integrations/supabase/types';

// Types
export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
  icon_name: string | null;
  parent_id: string | null;
  order_position: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  name_translations?: Record<string, string> | null;
  description_translations?: Record<string, string> | null;
}

export interface ProductCategoryInput {
  slug: string;
  name: string;
  description?: string;
  image_url?: string;
  icon_name?: string;
  parent_id?: string | null;
  order_position?: number;
  is_active?: boolean;
}

export interface SpecificationItem {
  label: string;
  values: string[];
}

export interface SpecificationTranslations {
  en?: SpecificationItem[];
  es?: SpecificationItem[];
  fr?: SpecificationItem[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  short_description: string | null;
  full_description: string | null;
  hero_image_url: string | null;
  gallery_images: string[];
  video_urls: string[];
  optionals: string[];
  features: string[];
  specifications: SpecificationItem[];
  specification_models: string[];
  category_id: string | null;
  order_position: number;
  is_active: boolean;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
  category?: ProductCategory;
  name_translations?: Record<string, string> | null;
  short_description_translations?: Record<string, string> | null;
  full_description_translations?: Record<string, string> | null;
  features_translations?: Record<string, string[]> | null;
  optionals_translations?: Record<string, string[]> | null;
  specification_models_translations?: Record<string, string[]> | null;
}

export interface ProductInput {
  slug: string;
  name: string;
  short_description?: string;
  full_description?: string;
  hero_image_url?: string;
  gallery_images?: string[];
  video_urls?: string[];
  optionals?: string[];
  features?: string[];
  specifications?: SpecificationItem[];
  specification_models?: string[];
  category_id?: string | null;
  order_position?: number;
  is_active?: boolean;
  meta_title?: string;
  meta_description?: string;
}

// Helper to parse specifications array from JSON
const parseSpecsArray = (specs: unknown): SpecificationItem[] => {
  if (!specs || !Array.isArray(specs)) return [];
  return specs.map((item) => {
    if (typeof item === 'object' && item !== null && 'label' in item && 'values' in item) {
      return {
        label: String((item as { label: unknown }).label || ''),
        values: Array.isArray((item as { values: unknown }).values) 
          ? ((item as { values: unknown[] }).values).map(String)
          : []
      };
    }
    return { label: '', values: [] };
  });
};

// Helper to convert specifications with translation support
const parseSpecifications = (
  specs: Json | null, 
  translations: Json | null | undefined, 
  language: string
): SpecificationItem[] => {
  const defaultSpecs = parseSpecsArray(specs);
  
  // Portuguese is the default language, return original value
  if (language === 'pt-BR' || !translations) {
    return defaultSpecs;
  }

  // Map language codes to translation keys
  const langKey = language === 'en' ? 'en' : language === 'es' ? 'es' : language === 'fr' ? 'fr' : null;
  
  if (langKey && typeof translations === 'object' && translations !== null) {
    const translatedSpecs = (translations as Record<string, unknown>)[langKey];
    if (translatedSpecs) {
      const parsed = parseSpecsArray(translatedSpecs);
      if (parsed.length > 0) {
        return parsed;
      }
    }
  }

  // Fallback to default value
  return defaultSpecs;
};

// Helper to translate category
async function translateCategory(id: string, name: string, description?: string) {
  const textsToTranslate = [{ key: 'name', value: name }];
  if (description) {
    textsToTranslate.push({ key: 'description', value: description });
  }

  const translations = await translateTexts(textsToTranslate, 'category');
  
  if (translations.length > 0) {
    const updateData: Record<string, unknown> = {
      name_translations: buildTranslationObject(translations, 'name'),
    };
    if (description) {
      updateData.description_translations = buildTranslationObject(translations, 'description');
    }

    await supabase
      .from('product_categories')
      .update(updateData)
      .eq('id', id);
  }
}

// Helper to build specifications translation object
function buildSpecificationsTranslationObject(
  translations: { key: string; en?: string; es?: string; fr?: string }[],
  specs: SpecificationItem[]
): SpecificationTranslations | null {
  if (!translations.length || !specs.length) return null;
  
  const result: SpecificationTranslations = { en: [], es: [], fr: [] };
  
  specs.forEach((spec, i) => {
    const labelKey = `spec_label_${i}`;
    const labelTranslation = translations.find(t => t.key === labelKey);
    
    // Build translated values for each specification
    const valueTranslations: { en: string[]; es: string[]; fr: string[] } = { en: [], es: [], fr: [] };
    spec.values.forEach((_, vIndex) => {
      const valueKey = `spec_value_${i}_${vIndex}`;
      const valueTranslation = translations.find(t => t.key === valueKey);
      if (valueTranslation) {
        valueTranslations.en.push(valueTranslation.en || spec.values[vIndex]);
        valueTranslations.es.push(valueTranslation.es || spec.values[vIndex]);
        valueTranslations.fr.push(valueTranslation.fr || spec.values[vIndex]);
      } else {
        valueTranslations.en.push(spec.values[vIndex]);
        valueTranslations.es.push(spec.values[vIndex]);
        valueTranslations.fr.push(spec.values[vIndex]);
      }
    });
    
    result.en!.push({
      label: labelTranslation?.en || spec.label,
      values: valueTranslations.en
    });
    result.es!.push({
      label: labelTranslation?.es || spec.label,
      values: valueTranslations.es
    });
    result.fr!.push({
      label: labelTranslation?.fr || spec.label,
      values: valueTranslations.fr
    });
  });
  
  return result;
}

// Helper to translate product
async function translateProduct(id: string, product: ProductInput) {
  try {
    const textsToTranslate: { key: string; value: string }[] = [];
    
    if (product.name) {
      textsToTranslate.push({ key: 'name', value: product.name });
    }
    if (product.short_description) {
      textsToTranslate.push({ key: 'short_description', value: product.short_description });
    }
    if (product.full_description) {
      textsToTranslate.push({ key: 'full_description', value: product.full_description });
    }
    
    // Add features with indexed keys
    const featureKeys: string[] = [];
    if (product.features && product.features.length > 0) {
      product.features.forEach((feature, i) => {
        const key = `feature_${i}`;
        featureKeys.push(key);
        textsToTranslate.push({ key, value: feature });
      });
    }
    
    // Add optionals with indexed keys
    const optionalKeys: string[] = [];
    if (product.optionals && product.optionals.length > 0) {
      product.optionals.forEach((optional, i) => {
        const key = `optional_${i}`;
        optionalKeys.push(key);
        textsToTranslate.push({ key, value: optional });
      });
    }
    
    // Add specification models with indexed keys
    const modelKeys: string[] = [];
    if (product.specification_models && product.specification_models.length > 0) {
      product.specification_models.forEach((model, i) => {
        const key = `model_${i}`;
        modelKeys.push(key);
        textsToTranslate.push({ key, value: model });
      });
    }
    
    // Add specifications with indexed keys (labels only - values are usually numbers/units)
    if (product.specifications && product.specifications.length > 0) {
      product.specifications.forEach((spec, i) => {
        textsToTranslate.push({ key: `spec_label_${i}`, value: spec.label });
        spec.values.forEach((value, vIndex) => {
          if (/[a-zA-ZÀ-ÿ]/.test(value) && !/^\d+(\.\d+)?\s*(mm|cm|m|kg|g|l|ml|rpm|kw|hp|v|a|hz|%|°|º)$/i.test(value)) {
            textsToTranslate.push({ key: `spec_value_${i}_${vIndex}`, value });
          }
        });
      });
    }

    if (textsToTranslate.length === 0) return;

    const translations = await translateTexts(textsToTranslate, 'product');
    
    if (translations.length > 0) {
      const updateData: Record<string, unknown> = {};
      
      const nameTranslation = buildTranslationObject(translations, 'name');
      if (nameTranslation) updateData.name_translations = nameTranslation;
      
      const shortDescTranslation = buildTranslationObject(translations, 'short_description');
      if (shortDescTranslation) updateData.short_description_translations = shortDescTranslation;
      
      const fullDescTranslation = buildTranslationObject(translations, 'full_description');
      if (fullDescTranslation) updateData.full_description_translations = fullDescTranslation;
      
      if (featureKeys.length > 0) {
        const featuresTranslation = buildArrayTranslationObject(translations, featureKeys);
        if (featuresTranslation) updateData.features_translations = featuresTranslation;
      }
      
      if (optionalKeys.length > 0) {
        const optionalsTranslation = buildArrayTranslationObject(translations, optionalKeys);
        if (optionalsTranslation) updateData.optionals_translations = optionalsTranslation;
      }
      
      // Build specification models translations
      if (modelKeys.length > 0) {
        const modelsTranslation = buildArrayTranslationObject(translations, modelKeys);
        if (modelsTranslation) updateData.specification_models_translations = modelsTranslation;
      }
      
      // Build specifications translations
      if (product.specifications && product.specifications.length > 0) {
        const specsTranslation = buildSpecificationsTranslationObject(translations, product.specifications);
        if (specsTranslation) updateData.specifications_translations = specsTranslation;
      }

      if (Object.keys(updateData).length > 0) {
        await supabase
          .from('products')
          .update(updateData)
          .eq('id', id);
      }
    }
  } catch (error) {
    console.error('Translation error:', error);
  }
}

// Categories Hook
export const useCategories = () => {
  const queryClient = useQueryClient();
  const { language } = useLanguage();

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['product_categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('product_categories')
        .select('*')
        .order('order_position', { ascending: true });

      if (error) throw error;
      return data || [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    select: (data) => data.map(item => ({
      ...item,
      name: getTranslatedField(item.name, (item as any).name_translations, language),
      description: getTranslatedField(item.description, (item as any).description_translations, language),
    })) as ProductCategory[],
  });

  const createMutation = useMutation({
    mutationFn: async (input: ProductCategoryInput) => {
      const { data, error } = await supabase
        .from('product_categories')
        .insert(input)
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translateCategory(data.id, input.name, input.description).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product_categories'] });
      toast({ title: 'Setor criado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao criar setor', description: error.message, variant: 'destructive' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...input }: ProductCategoryInput & { id: string }) => {
      const { data, error } = await supabase
        .from('product_categories')
        .update(input)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translateCategory(id, input.name, input.description).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product_categories'] });
      toast({ title: 'Setor atualizado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao atualizar setor', description: error.message, variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('product_categories').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product_categories'] });
      toast({ title: 'Setor removido com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao remover setor', description: error.message, variant: 'destructive' });
    },
  });

  return {
    categories,
    isLoading,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    remove: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};

// Products Hook
export const useProducts = (categoryId?: string) => {
  const queryClient = useQueryClient();
  const { language } = useLanguage();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', categoryId, language],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select('*, category:product_categories(*)')
        .order('order_position', { ascending: true });

      if (categoryId) {
        query = query.eq('category_id', categoryId);
      }

      const { data, error } = await query;

      if (error) throw error;
      return (data || []).map((item) => ({
        ...item,
        name: getTranslatedField(item.name, (item as any).name_translations, language),
        short_description: getTranslatedField(item.short_description, (item as any).short_description_translations, language),
        full_description: getTranslatedField(item.full_description, (item as any).full_description_translations, language),
        features: getTranslatedArrayField(item.features, (item as any).features_translations, language),
        optionals: getTranslatedArrayField((item as any).optionals, (item as any).optionals_translations, language),
        specification_models: getTranslatedArrayField((item as any).specification_models, (item as any).specification_models_translations, language),
        gallery_images: item.gallery_images || [],
        video_urls: (item as any).video_urls || [],
        specifications: parseSpecifications(item.specifications, (item as any).specifications_translations, language),
        order_position: item.order_position || 0,
        is_active: item.is_active ?? true,
        category: item.category ? {
          ...item.category,
          name: getTranslatedField(item.category.name, (item.category as any).name_translations, language),
          description: getTranslatedField(item.category.description, (item.category as any).description_translations, language),
        } : undefined,
      })) as Product[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (input: ProductInput) => {
      const { data, error } = await supabase
        .from('products')
        .insert({
          ...input,
          specifications: input.specifications as unknown as Json,
        })
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translateProduct(data.id, input).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast({ title: 'Produto criado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao criar produto', description: error.message, variant: 'destructive' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...input }: ProductInput & { id: string }) => {
      const { data, error } = await supabase
        .from('products')
        .update({
          ...input,
          specifications: input.specifications as unknown as Json,
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translateProduct(id, input).catch(err => {
        console.error('Translation failed:', err);
      });
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast({ title: 'Produto atualizado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao atualizar produto', description: error.message, variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast({ title: 'Produto removido com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao remover produto', description: error.message, variant: 'destructive' });
    },
  });

  return {
    products,
    isLoading,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    remove: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};

// Single product by slug
export const useProductBySlug = (slug: string) => {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['product', slug, language],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, category:product_categories(*)')
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle();

      if (error) throw error;
      if (!data) return null;

      return {
        ...data,
        name: getTranslatedField(data.name, (data as any).name_translations, language),
        short_description: getTranslatedField(data.short_description, (data as any).short_description_translations, language),
        full_description: getTranslatedField(data.full_description, (data as any).full_description_translations, language),
        features: getTranslatedArrayField(data.features, (data as any).features_translations, language),
        optionals: getTranslatedArrayField((data as any).optionals, (data as any).optionals_translations, language),
        specification_models: getTranslatedArrayField((data as any).specification_models, (data as any).specification_models_translations, language),
        gallery_images: data.gallery_images || [],
        video_urls: (data as any).video_urls || [],
        specifications: parseSpecifications(data.specifications, (data as any).specifications_translations, language),
        order_position: data.order_position || 0,
        is_active: data.is_active ?? true,
        category: data.category ? {
          ...data.category,
          name: getTranslatedField(data.category.name, (data.category as any).name_translations, language),
          description: getTranslatedField(data.category.description, (data.category as any).description_translations, language),
        } : undefined,
      } as Product;
    },
    enabled: !!slug,
  });
};

// Category by slug
export const useCategoryBySlug = (slug: string) => {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['category', slug, language],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('product_categories')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle();

      if (error) throw error;
      if (!data) return null;
      
      return {
        ...data,
        name: getTranslatedField(data.name, (data as any).name_translations, language),
        description: getTranslatedField(data.description, (data as any).description_translations, language),
      } as ProductCategory;
    },
    enabled: !!slug,
  });
};

// Products by category slug
export const useProductsByCategorySlug = (categorySlug: string) => {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['products_by_category', categorySlug, language],
    queryFn: async () => {
      // First get the category
      const { data: category, error: catError } = await supabase
        .from('product_categories')
        .select('id')
        .eq('slug', categorySlug)
        .eq('is_active', true)
        .maybeSingle();

      if (catError) throw catError;
      if (!category) return [];

      // Then get products
      const { data, error } = await supabase
        .from('products')
        .select('*, category:product_categories(*)')
        .eq('category_id', category.id)
        .eq('is_active', true)
        .order('order_position', { ascending: true });

      if (error) throw error;

      return (data || []).map((item) => ({
        ...item,
        name: getTranslatedField(item.name, (item as any).name_translations, language),
        short_description: getTranslatedField(item.short_description, (item as any).short_description_translations, language),
        full_description: getTranslatedField(item.full_description, (item as any).full_description_translations, language),
        features: getTranslatedArrayField(item.features, (item as any).features_translations, language),
        optionals: getTranslatedArrayField((item as any).optionals, (item as any).optionals_translations, language),
        specification_models: getTranslatedArrayField((item as any).specification_models, (item as any).specification_models_translations, language),
        gallery_images: item.gallery_images || [],
        video_urls: (item as any).video_urls || [],
        specifications: parseSpecifications(item.specifications, (item as any).specifications_translations, language),
        order_position: item.order_position || 0,
        is_active: item.is_active ?? true,
        category: item.category ? {
          ...item.category,
          name: getTranslatedField(item.category.name, (item.category as any).name_translations, language),
          description: getTranslatedField(item.category.description, (item.category as any).description_translations, language),
        } : undefined,
      })) as Product[];
    },
    enabled: !!categorySlug,
  });
};
