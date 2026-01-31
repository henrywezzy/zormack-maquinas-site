import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslatedField } from '@/lib/getTranslation';
import { translateTexts, buildTranslationObject } from '@/hooks/useTranslation';

export interface MenuItem {
  id: string;
  label: string;
  url: string;
  order_position: number;
  is_visible: boolean;
  menu_type: string;
  parent_id: string | null;
  icon_name: string | null;
  created_at: string;
  label_translations?: Record<string, string> | null;
}

export interface MenuInput {
  label: string;
  url: string;
  order_position?: number;
  is_visible?: boolean;
  menu_type?: string;
  parent_id?: string | null;
  icon_name?: string | null;
}

export const MENU_TYPES = [
  { value: 'navbar', label: 'Menu Principal (Navbar)' },
  { value: 'footer', label: 'Rodapé (Footer)' },
  { value: 'footer_social', label: 'Redes Sociais' },
  { value: 'footer_legal', label: 'Links Legais' },
  { value: 'footer_content', label: 'Footer (Conteúdo)' },
] as const;

// Helper to translate menu item
async function translateMenuItem(id: string, label: string) {
  const translations = await translateTexts([{ key: 'label', value: label }], 'menu');
  
  if (translations.length > 0) {
    const labelTranslation = buildTranslationObject(translations, 'label');
    if (labelTranslation) {
      await supabase
        .from('site_menus')
        .update({ label_translations: labelTranslation })
        .eq('id', id);
    }
  }
}

export const useMenus = (menuType?: string) => {
  const queryClient = useQueryClient();
  const { language } = useLanguage();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['site_menus', menuType],
    queryFn: async () => {
      let query = supabase
        .from('site_menus')
        .select('*')
        .order('order_position', { ascending: true });

      if (menuType) {
        query = query.eq('menu_type', menuType);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data || [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    select: (data) => data.map(item => ({
      ...item,
      label: getTranslatedField(item.label, (item as any).label_translations, language),
    })) as MenuItem[],
  });

  const createMutation = useMutation({
    mutationFn: async (input: MenuInput) => {
      const { data, error } = await supabase
        .from('site_menus')
        .insert({
          ...input,
          menu_type: input.menu_type || 'navbar',
        })
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translateMenuItem(data.id, input.label).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['site_menus'] });
      queryClient.invalidateQueries({ queryKey: ['visible_menus'] });
      toast({ title: 'Menu criado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao criar menu', description: error.message, variant: 'destructive' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...input }: MenuInput & { id: string }) => {
      const { data, error } = await supabase
        .from('site_menus')
        .update(input)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      // Trigger translation in background
      translateMenuItem(id, input.label).catch(console.error);
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['site_menus'] });
      queryClient.invalidateQueries({ queryKey: ['visible_menus'] });
      toast({ title: 'Menu atualizado com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao atualizar menu', description: error.message, variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('site_menus').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['site_menus'] });
      queryClient.invalidateQueries({ queryKey: ['visible_menus'] });
      toast({ title: 'Menu removido com sucesso!' });
    },
    onError: (error) => {
      toast({ title: 'Erro ao remover menu', description: error.message, variant: 'destructive' });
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

// Hook to get menus for the frontend (visible only)
export const useVisibleMenus = (menuType: string) => {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['visible_menus', menuType],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_menus')
        .select('*')
        .eq('menu_type', menuType)
        .eq('is_visible', true)
        .order('order_position', { ascending: true });

      if (error) throw error;
      return data || [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    select: (data) => data.map(item => ({
      ...item,
      label: getTranslatedField(item.label, (item as any).label_translations, language),
    })) as MenuItem[],
  });
};
