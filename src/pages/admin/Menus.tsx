import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { useMenus, MenuItem, MenuInput, MENU_TYPES } from '@/hooks/useMenus';
import { useSiteContent, ContentInput } from '@/hooks/useSiteContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Pencil, Trash2, Loader2, Menu, Globe, Link2, FileText, Save } from 'lucide-react';
import SocialIconSelector, { SOCIAL_ICON_MAP } from '@/components/admin/SocialIconSelector';
import { Label } from '@/components/ui/label';

// Content fields configuration with friendly labels
const CONTENT_FIELDS = [
  { key: 'contact_phone', label: 'Telefone', placeholder: '41997169262', hint: 'Digite apenas números. Ex: 41997169262' },
  { key: 'contact_email', label: 'E-mail', placeholder: 'contato@empresa.com.br', hint: '' },
  { key: 'contact_address', label: 'Endereço (Linha 1)', placeholder: 'Rua Exemplo, 123', hint: '' },
  { key: 'contact_address_line2', label: 'Endereço (Linha 2)', placeholder: 'Bairro - Cidade, UF', hint: '' },
  { key: 'contact_whatsapp', label: 'WhatsApp', placeholder: '5541997169262', hint: 'Digite com código do país. Ex: 5541997169262' },
  { key: 'company_cnpj', label: 'CNPJ', placeholder: '00000000000100', hint: 'Digite apenas números. Ex: 00000000000100' },
  { key: 'working_hours', label: 'Horário de Funcionamento', placeholder: 'Seg-Sex: 8h-18h', hint: '' },
];

const Menus = () => {
  const [selectedType, setSelectedType] = useState<string>('navbar');
  const { items, isLoading, create, update, remove, isCreating, isUpdating, isDeleting } = useMenus(selectedType);
  const { items: contentItems, isLoading: isLoadingContent, upsert, isUpserting } = useSiteContent();
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<MenuInput>({
    label: '',
    url: '',
    order_position: 0,
    is_visible: true,
    menu_type: 'navbar',
    icon_name: null,
  });
  
  // Content form state
  const [contentForm, setContentForm] = useState<Record<string, string>>({});
  const [contentSaving, setContentSaving] = useState<Record<string, boolean>>({});

  // Initialize content form when tab changes or content loads
  const initializeContentForm = () => {
    const initialValues: Record<string, string> = {};
    CONTENT_FIELDS.forEach(field => {
      const existing = contentItems.find(item => item.key === field.key);
      initialValues[field.key] = existing?.value || '';
    });
    setContentForm(initialValues);
  };

  // When content items load, initialize the form
  useState(() => {
    if (contentItems.length > 0) {
      initializeContentForm();
    }
  });

  const resetForm = () => {
    setForm({
      label: '',
      url: '',
      order_position: 0,
      is_visible: true,
      menu_type: selectedType,
      icon_name: null,
    });
    setEditingItem(null);
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setForm({
      label: item.label,
      url: item.url,
      order_position: item.order_position,
      is_visible: item.is_visible,
      menu_type: item.menu_type,
      icon_name: item.icon_name,
    });
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      update({ id: editingItem.id, ...form });
    } else {
      create({ ...form, menu_type: selectedType });
    }
    setIsOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja remover este menu?')) {
      remove(id);
    }
  };

  const handleContentSave = async (key: string) => {
    setContentSaving(prev => ({ ...prev, [key]: true }));
    try {
      upsert({ key, value: contentForm[key] || '' });
    } finally {
      setTimeout(() => {
        setContentSaving(prev => ({ ...prev, [key]: false }));
      }, 500);
    }
  };

  const handleContentChange = (key: string, value: string) => {
    setContentForm(prev => ({ ...prev, [key]: value }));
  };

  const getMenuIcon = (type: string) => {
    switch (type) {
      case 'navbar':
        return <Menu className="h-4 w-4" />;
      case 'footer_social':
        return <Globe className="h-4 w-4" />;
      case 'footer_content':
        return <FileText className="h-4 w-4" />;
      default:
        return <Link2 className="h-4 w-4" />;
    }
  };

  // Check if current type should show icon selector
  const showIconSelector = form.menu_type === 'footer_social';

  // Get icon component for display in list
  const getItemIcon = (item: MenuItem) => {
    if (item.icon_name && SOCIAL_ICON_MAP[item.icon_name]) {
      const Icon = SOCIAL_ICON_MAP[item.icon_name];
      return <Icon className="h-5 w-5 text-primary" />;
    }
    return null;
  };

  // Render content editor for footer_content tab
  const renderContentEditor = () => {
    if (isLoadingContent) {
      return (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    // Initialize form values from loaded content if needed
    const getFieldValue = (key: string) => {
      if (contentForm[key] !== undefined) {
        return contentForm[key];
      }
      const existing = contentItems.find(item => item.key === key);
      return existing?.value || '';
    };

    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Informações do Rodapé
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure as informações de contato e dados da empresa que aparecem no rodapé do site.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {CONTENT_FIELDS.map((field) => (
            <div key={field.key} className="space-y-2">
              <Label htmlFor={field.key}>{field.label}</Label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    id={field.key}
                    value={getFieldValue(field.key)}
                    onChange={(e) => handleContentChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                  />
                  {field.hint && (
                    <p className="text-xs text-muted-foreground mt-1">{field.hint}</p>
                  )}
                </div>
                <Button
                  type="button"
                  size="icon"
                  onClick={() => handleContentSave(field.key)}
                  disabled={contentSaving[field.key] || isUpserting}
                >
                  {contentSaving[field.key] ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  };

  return (
    <AdminLayout title="Menus">
      <div className="space-y-6">
        <Tabs value={selectedType} onValueChange={setSelectedType}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <TabsList>
              {MENU_TYPES.map((type) => (
                <TabsTrigger key={type.value} value={type.value} className="flex items-center gap-2">
                  {getMenuIcon(type.value)}
                  <span className="hidden sm:inline">{type.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Only show "Novo Item" button for menu types, not for content */}
            {selectedType !== 'footer_content' && (
              <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Novo Item
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{editingItem ? 'Editar Menu' : 'Novo Menu'}</DialogTitle>
                    <DialogDescription>
                      Preencha os campos para {editingItem ? 'editar' : 'criar'} um item de menu.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Nome *</label>
                      <Input
                        value={form.label}
                        onChange={(e) => setForm({ ...form, label: e.target.value })}
                        placeholder="Ex: Produtos"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">URL *</label>
                      <Input
                        value={form.url}
                        onChange={(e) => setForm({ ...form, url: e.target.value })}
                        placeholder="Ex: /produtos ou https://..."
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Tipo de Menu</label>
                      <Select
                        value={form.menu_type}
                        onValueChange={(value) => setForm({ ...form, menu_type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {MENU_TYPES.filter(t => t.value !== 'footer_content').map((type) => (
                            <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Icon selector for social media */}
                    {showIconSelector && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Ícone da Rede Social</label>
                        <SocialIconSelector
                          value={form.icon_name}
                          onChange={(iconName) => setForm({ ...form, icon_name: iconName })}
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Ordem</label>
                      <Input
                        type="number"
                        value={form.order_position}
                        onChange={(e) => setForm({ ...form, order_position: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={form.is_visible}
                        onCheckedChange={(checked) => setForm({ ...form, is_visible: checked })}
                      />
                      <label className="text-sm font-medium">Visível</label>
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                      <Button type="button" variant="outline" onClick={() => { setIsOpen(false); resetForm(); }}>
                        Cancelar
                      </Button>
                      <Button type="submit" disabled={isCreating || isUpdating}>
                        {(isCreating || isUpdating) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Salvar
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>

          {MENU_TYPES.map((type) => (
            <TabsContent key={type.value} value={type.value}>
              {type.value === 'footer_content' ? (
                // Render content editor for footer_content tab
                renderContentEditor()
              ) : isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : items.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    <Menu className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Nenhum item no {type.label}.</p>
                    <p className="text-sm">Clique em "Novo Item" para adicionar.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <Card key={item.id} className={!item.is_visible ? 'opacity-50' : ''}>
                      <CardContent className="flex items-center gap-4 py-4">
                        {/* Show icon for social items */}
                        {selectedType === 'footer_social' && (
                          <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
                            {getItemIcon(item) || <Globe className="h-5 w-5 text-muted-foreground" />}
                          </div>
                        )}
                        <div className="flex-1">
                          <h3 className="font-medium">{item.label}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.url} • Ordem: {item.order_position}
                            {!item.is_visible && ' • Oculto'}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="icon" onClick={() => handleEdit(item)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="icon" onClick={() => handleDelete(item.id)} disabled={isDeleting}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default Menus;
