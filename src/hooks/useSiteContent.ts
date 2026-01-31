import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslatedField } from '@/lib/getTranslation';
import { translateTexts, buildTranslationObject } from '@/hooks/useTranslation';

export interface ContentItem {
  id: string;
  key: string;
  value: string;
  updated_at: string;
  value_translations?: Record<string, string> | null;
}

export interface ContentInput {
  key: string;
  value: string;
}

// Helper to translate content
async function translateContent(id: string, value: string) {
  const translations = await translateTexts([{ key: 'value', value }], 'content');
  
  if (translations.length > 0) {
    const valueTranslation = buildTranslationObject(translations, 'value');
    if (valueTranslation) {
      await supabase
        .from('site_content')
        .update({ value_translations: valueTranslation })
        .eq('id', id);
    }
  }
}

export const useSiteContent = () => {
  const queryClient = useQueryClient();
  const { language } = useLanguage();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['site_content', language],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_content')
        .select('*')
        .order('key', { ascending: true });

      if (error) throw error;
      
      return (data || []).map(item => ({
        ...item,
        value: getTranslatedField(item.value, (item as any).value_translations, language),
      })) as ContentItem[];
    },
  });

  const getContent = (key: string) => {
    return items.find((item) => item.key === key)?.value || '';
  };

  const upsertMutation = useMutation({
    mutationFn: async (input: ContentInput) => {
      const { data, error } = await supabase
        .from('site_content')
        .upsert(
          { ...input, updated_at: new Date().toISOString() },
          { onConflict: 'key' }
        )
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translateContent(data.id, input.value).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['site_content'] });
      toast({ title: 'Conteúdo salvo com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao salvar conteúdo', description: error.message, variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('site_content').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['site_content'] });
      toast({ title: 'Conteúdo removido com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao remover conteúdo', description: error.message, variant: 'destructive' });
    },
  });

  return {
    items,
    isLoading,
    getContent,
    upsert: upsertMutation.mutate,
    remove: deleteMutation.mutate,
    isUpserting: upsertMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};
