import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { useSiteContent, ContentItem, ContentInput } from '@/hooks/useSiteContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';

const Conteudo = () => {
  const { items, isLoading, upsert, remove, isUpserting, isDeleting } = useSiteContent();
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);
  const [form, setForm] = useState<ContentInput>({
    key: '',
    value: '',
  });

  const resetForm = () => {
    setForm({ key: '', value: '' });
    setEditingItem(null);
  };

  const handleEdit = (item: ContentItem) => {
    setEditingItem(item);
    setForm({
      key: item.key,
      value: item.value,
    });
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    upsert(form);
    setIsOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja remover este conteúdo?')) {
      remove(id);
    }
  };

  if (isLoading) {
    return (
      <AdminLayout title="Conteúdo">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Conteúdo">
      <div className="space-y-6">
        <div className="flex justify-end">
          <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Conteúdo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editingItem ? 'Editar Conteúdo' : 'Novo Conteúdo'}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Chave (identificador único) *</label>
                  <Input
                    value={form.key}
                    onChange={(e) => setForm({ ...form, key: e.target.value })}
                    placeholder="Ex: hero_titulo, sobre_descricao"
                    required
                    disabled={!!editingItem}
                  />
                  {!editingItem && (
                    <p className="text-xs text-muted-foreground">
                      Use nomes descritivos como: hero_titulo, sobre_texto, contato_endereco
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Valor *</label>
                  <Textarea
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                    placeholder="Digite o conteúdo..."
                    rows={5}
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => { setIsOpen(false); resetForm(); }}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={isUpserting}>
                    {isUpserting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Salvar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {items.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Nenhum conteúdo cadastrado. Clique em "Novo Conteúdo" para começar.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="flex items-start gap-4 py-4">
                  <div className="flex-1">
                    <h3 className="font-medium font-mono text-sm bg-muted inline-block px-2 py-1 rounded">
                      {item.key}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                      {item.value}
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
      </div>
    </AdminLayout>
  );
};

export default Conteudo;
