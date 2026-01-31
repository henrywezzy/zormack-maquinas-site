import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { useCategories, ProductCategory, ProductCategoryInput } from '@/hooks/useProducts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import IconSelector from '@/components/admin/IconSelector';
import { Plus, Pencil, Trash2, Loader2, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

const Setores = () => {
  const { categories, isLoading, create, update, remove, isCreating, isUpdating, isDeleting } = useCategories();
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProductCategory | null>(null);
  const [form, setForm] = useState<ProductCategoryInput>({
    slug: '',
    name: '',
    description: '',
    icon_name: 'Package',
    order_position: 0,
    is_active: true,
  });

  const resetForm = () => {
    setForm({
      slug: '',
      name: '',
      description: '',
      icon_name: 'Package',
      order_position: 0,
      is_active: true,
    });
    setEditingItem(null);
  };

  const handleEdit = (item: ProductCategory) => {
    setEditingItem(item);
    setForm({
      slug: item.slug,
      name: item.name,
      description: item.description || '',
      icon_name: (item as any).icon_name || 'Package',
      order_position: item.order_position,
      is_active: item.is_active,
    });
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      update({ id: editingItem.id, ...form });
    } else {
      create(form);
    }
    setIsOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja remover este setor? Isso também removerá todos os produtos associados.')) {
      remove(id);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const getIcon = (iconName: string | null): LucideIcon => {
    if (!iconName) return FolderOpen;
    return (Icons[iconName as keyof typeof Icons] as LucideIcon) || FolderOpen;
  };

  if (isLoading) {
    return (
      <AdminLayout title="Setores">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Setores">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <p className="text-muted-foreground">
            Gerencie os setores de produtos (Madeireira, Moveleira, etc.)
          </p>
          <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Setor
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[90vw] max-w-[360px] p-4">
              <DialogHeader className="pb-2">
                <DialogTitle className="text-lg">{editingItem ? 'Editar Setor' : 'Novo Setor'}</DialogTitle>
                <DialogDescription className="sr-only">
                  {editingItem ? 'Edite as informações do setor' : 'Adicione um novo setor de produtos'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-sm font-medium">Nome *</label>
                  <Input
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      setForm({ 
                        ...form, 
                        name,
                        slug: editingItem ? form.slug : generateSlug(name)
                      });
                    }}
                    placeholder="Ex: Madeireira"
                    required
                    className="h-9"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Slug (URL) *</label>
                  <Input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="Ex: madeireira"
                    required
                    className="h-9"
                  />
                  <p className="text-xs text-muted-foreground">
                    /produtos/{form.slug || 'slug'}
                  </p>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Ícone</label>
                  <IconSelector
                    value={form.icon_name || 'Package'}
                    onChange={(iconName) => setForm({ ...form, icon_name: iconName })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Descrição</label>
                  <Textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={2}
                    placeholder="Descrição do setor"
                    className="resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm font-medium">Ordem</label>
                    <Input
                      type="number"
                      value={form.order_position}
                      onChange={(e) => setForm({ ...form, order_position: parseInt(e.target.value) || 0 })}
                      className="h-9"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-5">
                    <Switch
                      checked={form.is_active}
                      onCheckedChange={(checked) => setForm({ ...form, is_active: checked })}
                    />
                    <label className="text-sm font-medium">Ativo</label>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => { setIsOpen(false); resetForm(); }}>
                    Cancelar
                  </Button>
                  <Button type="submit" size="sm" disabled={isCreating || isUpdating}>
                    {(isCreating || isUpdating) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Salvar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {categories.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <FolderOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum setor cadastrado.</p>
              <p className="text-sm">Clique em "Novo Setor" para começar.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {categories.map((item) => {
              const Icon = getIcon((item as any).icon_name);
              return (
                <Card key={item.id} className={!item.is_active ? 'opacity-50' : ''}>
                  <CardContent className="flex items-center gap-4 py-4">
                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        /{item.slug} • Ordem: {item.order_position}
                        {!item.is_active && ' • Inativo'}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/admin/produtos?setor=${item.id}`}>
                          Ver Produtos
                        </Link>
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => handleEdit(item)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => handleDelete(item.id)} disabled={isDeleting}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Setores;
