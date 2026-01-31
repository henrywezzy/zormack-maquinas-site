import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslatedField } from '@/lib/getTranslation';
import { translateTexts, buildTranslationObject } from '@/hooks/useTranslation';

export interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  category: string | null;
  link: string | null;
  order_position: number;
  is_active: boolean;
  created_at: string;
  title_translations?: Record<string, string> | null;
  description_translations?: Record<string, string> | null;
}

export interface PortfolioInput {
  title: string;
  description?: string;
  image_url?: string;
  category?: string;
  link?: string;
  order_position?: number;
  is_active?: boolean;
}

// Helper to translate portfolio item
async function translatePortfolioItem(id: string, title: string, description?: string) {
  const textsToTranslate = [{ key: 'title', value: title }];
  if (description) {
    textsToTranslate.push({ key: 'description', value: description });
  }

  const translations = await translateTexts(textsToTranslate, 'portfolio');
  
  if (translations.length > 0) {
    const updateData: Record<string, unknown> = {
      title_translations: buildTranslationObject(translations, 'title'),
    };
    if (description) {
      updateData.description_translations = buildTranslationObject(translations, 'description');
    }

    await supabase
      .from('portfolio')
      .update(updateData)
      .eq('id', id);
  }
}

export const usePortfolio = () => {
  const queryClient = useQueryClient();
  const { language } = useLanguage();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['portfolio', language],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('portfolio')
        .select('*')
        .order('order_position', { ascending: true });

      if (error) throw error;
      
      return (data || []).map(item => ({
        ...item,
        title: getTranslatedField(item.title, (item as any).title_translations, language),
        description: getTranslatedField(item.description, (item as any).description_translations, language),
      })) as PortfolioItem[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (input: PortfolioInput) => {
      const { data, error } = await supabase
        .from('portfolio')
        .insert(input)
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translatePortfolioItem(data.id, input.title, input.description).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      toast({ title: 'Card criado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao criar card', description: error.message, variant: 'destructive' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...input }: PortfolioInput & { id: string }) => {
      const { data, error } = await supabase
        .from('portfolio')
        .update(input)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translatePortfolioItem(id, input.title, input.description).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      toast({ title: 'Card atualizado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao atualizar card', description: error.message, variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('portfolio').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      toast({ title: 'Card removido com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao remover card', description: error.message, variant: 'destructive' });
    },
  });

  return {
    items,
    isLoading,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    remove: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};
