import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { useProducts, useCategories, Product, ProductInput, SpecificationItem } from '@/hooks/useProducts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import ImageUploader from '@/components/admin/ImageUploader';
import { Plus, Pencil, Trash2, Loader2, Package, X, GripVertical, Video, FileText, Image, List, Settings, Zap } from 'lucide-react';

const ProdutosAdmin = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategoryId = searchParams.get('setor') || undefined;
  
  const { products, isLoading, create, update, remove, isCreating, isUpdating, isDeleting } = useProducts(selectedCategoryId);
  const { categories } = useCategories();
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Product | null>(null);
  
  const [form, setForm] = useState<ProductInput>({
    slug: '',
    name: '',
    short_description: '',
    full_description: '',
    hero_image_url: '',
    gallery_images: [],
    video_urls: [],
    optionals: [],
    features: [],
    specifications: [],
    specification_models: [],
    category_id: null,
    order_position: 0,
    is_active: true,
    meta_title: '',
    meta_description: '',
  });

  // Feature input state
  const [newFeature, setNewFeature] = useState('');
  
  // Specification input state
  const [newSpecLabel, setNewSpecLabel] = useState('');
  const [newSpecValues, setNewSpecValues] = useState('');

  // Video input state
  const [newVideoUrl, setNewVideoUrl] = useState('');

  // Optional input state
  const [newOptional, setNewOptional] = useState('');

  // Model input state
  const [newModel, setNewModel] = useState('');

  const resetForm = () => {
    setForm({
      slug: '',
      name: '',
      short_description: '',
      full_description: '',
      hero_image_url: '',
      gallery_images: [],
      video_urls: [],
      optionals: [],
      features: [],
      specifications: [],
      specification_models: [],
      category_id: selectedCategoryId || null,
      order_position: 0,
      is_active: true,
      meta_title: '',
      meta_description: '',
    });
    setEditingItem(null);
    setNewFeature('');
    setNewSpecLabel('');
    setNewSpecValues('');
    setNewVideoUrl('');
    setNewOptional('');
    setNewModel('');
  };

  const handleEdit = (item: Product) => {
    setEditingItem(item);
    setForm({
      slug: item.slug,
      name: item.name,
      short_description: item.short_description || '',
      full_description: item.full_description || '',
      hero_image_url: item.hero_image_url || '',
      gallery_images: item.gallery_images || [],
      video_urls: item.video_urls || [],
      optionals: item.optionals || [],
      features: item.features || [],
      specifications: item.specifications || [],
      specification_models: item.specification_models || [],
      category_id: item.category_id,
      order_position: item.order_position,
      is_active: item.is_active,
      meta_title: item.meta_title || '',
      meta_description: item.meta_description || '',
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
    if (confirm('Tem certeza que deseja remover este produto?')) {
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

  // Feature handlers
  const addFeature = () => {
    if (newFeature.trim()) {
      setForm({ ...form, features: [...(form.features || []), newFeature.trim()] });
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setForm({ ...form, features: form.features?.filter((_, i) => i !== index) });
  };

  // Optional handlers
  const addOptional = () => {
    if (newOptional.trim()) {
      setForm({ ...form, optionals: [...(form.optionals || []), newOptional.trim()] });
      setNewOptional('');
    }
  };

  const removeOptional = (index: number) => {
    setForm({ ...form, optionals: form.optionals?.filter((_, i) => i !== index) });
  };

  // Specification handlers
  const addSpecification = () => {
    if (newSpecLabel.trim() && newSpecValues.trim()) {
      const values = newSpecValues.split(',').map(v => v.trim()).filter(Boolean);
      const newSpec: SpecificationItem = { label: newSpecLabel.trim(), values };
      setForm({ ...form, specifications: [...(form.specifications || []), newSpec] });
      setNewSpecLabel('');
      setNewSpecValues('');
    }
  };

  const removeSpecification = (index: number) => {
    setForm({ ...form, specifications: form.specifications?.filter((_, i) => i !== index) });
  };

  // Model handlers
  const addModel = () => {
    if (newModel.trim()) {
      setForm({ ...form, specification_models: [...(form.specification_models || []), newModel.trim()] });
      setNewModel('');
    }
  };

  const removeModel = (index: number) => {
    setForm({ ...form, specification_models: form.specification_models?.filter((_, i) => i !== index) });
  };

  // Gallery handlers
  const addGalleryImage = (url: string) => {
    if (url) {
      setForm({ ...form, gallery_images: [...(form.gallery_images || []), url] });
    }
  };

  const removeGalleryImage = (index: number) => {
    setForm({ ...form, gallery_images: form.gallery_images?.filter((_, i) => i !== index) });
  };

  // Video handlers
  const addVideoUrl = () => {
    if (newVideoUrl.trim()) {
      // Validate YouTube URL
      const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)[\w-]+/;
      if (youtubeRegex.test(newVideoUrl.trim())) {
        setForm({ ...form, video_urls: [...(form.video_urls || []), newVideoUrl.trim()] });
        setNewVideoUrl('');
      } else {
        alert('Por favor, insira uma URL válida do YouTube');
      }
    }
  };

  const removeVideoUrl = (index: number) => {
    setForm({ ...form, video_urls: form.video_urls?.filter((_, i) => i !== index) });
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
    return videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : '';
  };

  const getCategoryName = (categoryId: string | null) => {
    if (!categoryId) return 'Sem setor';
    const category = categories.find(c => c.id === categoryId);
    return category?.name || 'Desconhecido';
  };

  if (isLoading) {
    return (
      <AdminLayout title="Produtos">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Produtos">
      <div className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <Select
            value={selectedCategoryId || 'all'}
            onValueChange={(value) => {
              if (value === 'all') {
                searchParams.delete('setor');
              } else {
                searchParams.set('setor', value);
              }
              setSearchParams(searchParams);
            }}
          >
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filtrar por setor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os setores</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Novo Produto
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-3xl h-[90vh] max-h-[90vh] p-0 gap-0 flex flex-col">
              <DialogHeader className="px-4 py-3 border-b flex-shrink-0">
                <DialogTitle className="text-base">{editingItem ? 'Editar Produto' : 'Novo Produto'}</DialogTitle>
                <DialogDescription className="sr-only">
                  Preencha as informações do produto
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                <Tabs defaultValue="basic" className="flex flex-col flex-1 min-h-0">
                  <div className="px-4 pt-3 flex-shrink-0 overflow-x-auto">
                    <TabsList className="inline-flex w-auto min-w-full sm:w-full sm:grid sm:grid-cols-6 h-auto p-1">
                      <TabsTrigger value="basic" className="flex-shrink-0 text-xs sm:text-sm px-2 py-1.5">
                        <FileText className="h-3.5 w-3.5 sm:hidden" />
                        <span className="hidden sm:inline">Básico</span>
                      </TabsTrigger>
                      <TabsTrigger value="media" className="flex-shrink-0 text-xs sm:text-sm px-2 py-1.5">
                        <Image className="h-3.5 w-3.5 sm:hidden" />
                        <span className="hidden sm:inline">Imagens</span>
                      </TabsTrigger>
                      <TabsTrigger value="videos" className="flex-shrink-0 text-xs sm:text-sm px-2 py-1.5">
                        <Video className="h-3.5 w-3.5 sm:hidden" />
                        <span className="hidden sm:inline">Vídeos</span>
                      </TabsTrigger>
                      <TabsTrigger value="features" className="flex-shrink-0 text-xs sm:text-sm px-2 py-1.5">
                        <Zap className="h-3.5 w-3.5 sm:hidden" />
                        <span className="hidden sm:inline">Características</span>
                      </TabsTrigger>
                      <TabsTrigger value="optionals" className="flex-shrink-0 text-xs sm:text-sm px-2 py-1.5">
                        <List className="h-3.5 w-3.5 sm:hidden" />
                        <span className="hidden sm:inline">Opcionais</span>
                      </TabsTrigger>
                      <TabsTrigger value="specs" className="flex-shrink-0 text-xs sm:text-sm px-2 py-1.5">
                        <Settings className="h-3.5 w-3.5 sm:hidden" />
                        <span className="hidden sm:inline">Especificações</span>
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  <ScrollArea className="flex-1 min-h-0">
                    <div className="px-4 pb-4">
                      {/* Basic Info */}
                      <TabsContent value="basic" className="space-y-4 mt-4 data-[state=inactive]:hidden">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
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
                              placeholder="Ex: Serra Múltipla"
                              required
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-sm font-medium">Slug (URL) *</label>
                            <Input
                              value={form.slug}
                              onChange={(e) => setForm({ ...form, slug: e.target.value })}
                              placeholder="Ex: serra-multipla"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Setor</label>
                          <Select
                            value={form.category_id || 'none'}
                            onValueChange={(value) => setForm({ ...form, category_id: value === 'none' ? null : value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione um setor" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">Sem setor</SelectItem>
                              {categories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Descrição Curta</label>
                          <Textarea
                            value={form.short_description}
                            onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                            rows={2}
                            placeholder="Breve descrição para listagens"
                            className="resize-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Descrição Completa</label>
                          <Textarea
                            value={form.full_description}
                            onChange={(e) => setForm({ ...form, full_description: e.target.value })}
                            rows={4}
                            placeholder="Descrição detalhada do produto"
                            className="resize-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-sm font-medium">Ordem</label>
                            <Input
                              type="number"
                              value={form.order_position}
                              onChange={(e) => setForm({ ...form, order_position: parseInt(e.target.value) || 0 })}
                            />
                          </div>
                          <div className="flex items-center gap-2 pt-6">
                            <Switch
                              checked={form.is_active}
                              onCheckedChange={(checked) => setForm({ ...form, is_active: checked })}
                            />
                            <label className="text-sm font-medium">Ativo</label>
                          </div>
                        </div>

                        <div className="border-t pt-4">
                          <h4 className="font-medium mb-3 text-sm">SEO</h4>
                          <div className="space-y-3">
                            <div className="space-y-1.5">
                              <label className="text-sm font-medium">Meta Título</label>
                              <Input
                                value={form.meta_title}
                                onChange={(e) => setForm({ ...form, meta_title: e.target.value })}
                                placeholder="Título para mecanismos de busca"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-sm font-medium">Meta Descrição</label>
                              <Textarea
                                value={form.meta_description}
                                onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
                                rows={2}
                                placeholder="Descrição para mecanismos de busca"
                                className="resize-none"
                              />
                            </div>
                          </div>
                        </div>
                      </TabsContent>

                      {/* Media */}
                      <TabsContent value="media" className="space-y-4 mt-4 data-[state=inactive]:hidden">
                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Imagem Principal</label>
                          <ImageUploader
                            value={form.hero_image_url}
                            onChange={(url) => setForm({ ...form, hero_image_url: url || '' })}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Galeria de Imagens</label>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {form.gallery_images?.map((img, index) => (
                              <div key={index} className="relative group">
                                <img src={img} alt="" className="w-full aspect-square object-cover rounded-lg" />
                                <button
                                  type="button"
                                  onClick={() => removeGalleryImage(index)}
                                  className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            ))}
                            <div className="aspect-square">
                              <ImageUploader
                                value=""
                                onChange={(url) => url && addGalleryImage(url)}
                                compact
                              />
                            </div>
                          </div>
                        </div>
                      </TabsContent>

                      {/* Videos */}
                      <TabsContent value="videos" className="space-y-4 mt-4 data-[state=inactive]:hidden">
                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Vídeos do YouTube</label>
                          <p className="text-xs text-muted-foreground">
                            Cole links do YouTube para adicionar vídeos ao produto.
                          </p>
                          <div className="flex gap-2">
                            <Input
                              value={newVideoUrl}
                              onChange={(e) => setNewVideoUrl(e.target.value)}
                              placeholder="https://youtube.com/watch?v=..."
                              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addVideoUrl(); } }}
                              className="flex-1"
                            />
                            <Button type="button" onClick={addVideoUrl} variant="secondary" size="icon" className="flex-shrink-0">
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {form.video_urls && form.video_urls.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {form.video_urls.map((url, index) => (
                              <div key={index} className="relative group rounded-lg overflow-hidden border">
                                <img 
                                  src={getYouTubeThumbnail(url)} 
                                  alt={`Vídeo ${index + 1}`}
                                  className="w-full aspect-video object-cover"
                                />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                  <Video className="h-8 w-8 text-white" />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeVideoUrl(index)}
                                  className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                                <div className="p-2 bg-muted">
                                  <p className="text-xs text-muted-foreground truncate">{url}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </TabsContent>

                      {/* Features */}
                      <TabsContent value="features" className="space-y-4 mt-4 data-[state=inactive]:hidden">
                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Características / Diferenciais</label>
                          <div className="flex gap-2">
                            <Input
                              value={newFeature}
                              onChange={(e) => setNewFeature(e.target.value)}
                              placeholder="Ex: Sistema de alinhamento a laser"
                              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addFeature(); } }}
                              className="flex-1"
                            />
                            <Button type="button" onClick={addFeature} variant="secondary" size="icon" className="flex-shrink-0">
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {form.features && form.features.length > 0 && (
                          <div className="space-y-2 overflow-hidden">
                            {form.features.map((feature, index) => (
                              <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded-lg min-w-0 overflow-hidden">
                                <GripVertical className="h-4 w-4 text-muted-foreground flex-shrink-0 hidden sm:block" />
                                <span className="flex-1 text-sm break-words line-clamp-2 sm:truncate sm:line-clamp-none min-w-0">{feature}</span>
                                <button
                                  type="button"
                                  onClick={() => removeFeature(index)}
                                  className="p-1 text-muted-foreground hover:text-destructive flex-shrink-0"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </TabsContent>

                      {/* Optionals */}
                      <TabsContent value="optionals" className="space-y-4 mt-4 data-[state=inactive]:hidden">
                        <div className="space-y-1.5">
                          <label className="text-sm font-medium">Opcionais</label>
                          <p className="text-xs text-muted-foreground">
                            Itens opcionais disponíveis para este produto.
                          </p>
                          <div className="flex gap-2">
                            <Input
                              value={newOptional}
                              onChange={(e) => setNewOptional(e.target.value)}
                              placeholder="Ex: Sistema de refrigeração"
                              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addOptional(); } }}
                              className="flex-1"
                            />
                            <Button type="button" onClick={addOptional} variant="secondary" size="icon" className="flex-shrink-0">
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {form.optionals && form.optionals.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {form.optionals.map((optional, index) => (
                              <div key={index} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-muted rounded-full text-sm">
                                <span className="truncate max-w-32">{optional}</span>
                                <button
                                  type="button"
                                  onClick={() => removeOptional(index)}
                                  className="p-0.5 text-muted-foreground hover:text-destructive flex-shrink-0"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </TabsContent>

                      {/* Specifications */}
                      <TabsContent value="specs" className="space-y-4 mt-4 data-[state=inactive]:hidden">
                        {/* Models Section */}
                        <div className="space-y-2 p-3 border rounded-lg bg-muted/30">
                          <div className="space-y-0.5">
                            <label className="text-sm font-semibold">Modelos de Máquina</label>
                            <p className="text-xs text-muted-foreground">
                              Defina os nomes dos modelos que aparecerão como colunas.
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Input
                              value={newModel}
                              onChange={(e) => setNewModel(e.target.value)}
                              placeholder="Ex: FENIX, FENIX PLUS"
                              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addModel(); } }}
                              className="flex-1"
                            />
                            <Button type="button" onClick={addModel} variant="secondary" size="icon" className="flex-shrink-0">
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          {form.specification_models && form.specification_models.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {form.specification_models.map((model, index) => (
                                <div key={index} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium">
                                  <span className="truncate max-w-24">{model}</span>
                                  <button
                                    type="button"
                                    onClick={() => removeModel(index)}
                                    className="p-0.5 text-muted-foreground hover:text-destructive flex-shrink-0"
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Specifications Section */}
                        <div className="space-y-2">
                          <label className="text-sm font-semibold">Especificações Técnicas</label>
                          <p className="text-xs text-muted-foreground">
                            Adicione especificações com valores separados por vírgula.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <Input
                              value={newSpecLabel}
                              onChange={(e) => setNewSpecLabel(e.target.value)}
                              placeholder="Ex: Largura de corte"
                            />
                            <Input
                              value={newSpecValues}
                              onChange={(e) => setNewSpecValues(e.target.value)}
                              placeholder={form.specification_models?.length ? `Valores: ${form.specification_models.length} por modelo` : 'Valores separados por vírgula'}
                              className="sm:col-span-2"
                              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSpecification(); } }}
                            />
                          </div>
                          <Button type="button" onClick={addSpecification} variant="secondary" size="sm">
                            <Plus className="h-4 w-4 mr-1" />
                            Adicionar
                          </Button>
                        </div>

                        {form.specifications && form.specifications.length > 0 && (
                          <div className="border rounded-lg overflow-x-auto">
                            <table className="w-full text-sm min-w-[300px]">
                              <thead className="bg-muted">
                                <tr>
                                  <th className="text-left p-2 font-medium whitespace-nowrap">Especificação</th>
                                  {form.specification_models && form.specification_models.length > 0 ? (
                                    form.specification_models.map((model, i) => (
                                      <th key={i} className="text-center p-2 font-medium whitespace-nowrap">{model}</th>
                                    ))
                                  ) : (
                                    <th className="text-left p-2 font-medium">Valores</th>
                                  )}
                                  <th className="w-10"></th>
                                </tr>
                              </thead>
                              <tbody>
                                {form.specifications.map((spec, index) => (
                                  <tr key={index} className="border-t">
                                    <td className="p-2 whitespace-nowrap">{spec.label}</td>
                                    {form.specification_models && form.specification_models.length > 0 ? (
                                      form.specification_models.map((_, i) => (
                                        <td key={i} className="p-2 text-center text-muted-foreground whitespace-nowrap">
                                          {spec.values[i] || '-'}
                                        </td>
                                      ))
                                    ) : (
                                      <td className="p-2 text-muted-foreground">{spec.values.join(', ')}</td>
                                    )}
                                    <td className="p-2">
                                      <button
                                        type="button"
                                        onClick={() => removeSpecification(index)}
                                        className="p-1 text-muted-foreground hover:text-destructive"
                                      >
                                        <X className="h-4 w-4" />
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </TabsContent>
                    </div>
                  </ScrollArea>
                </Tabs>

                <div className="flex justify-end gap-2 p-4 border-t bg-background flex-shrink-0">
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

        {products.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              <Package className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Nenhum produto cadastrado{selectedCategoryId ? ' neste setor' : ''}.</p>
              <p className="text-xs mt-1">Clique em "Novo Produto" para começar.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {products.map((item) => (
              <Card key={item.id} className={!item.is_active ? 'opacity-50' : ''}>
                <CardContent className="flex items-center gap-3 p-3">
                  {item.hero_image_url ? (
                    <img
                      src={item.hero_image_url}
                      alt={item.name}
                      className="h-12 w-12 sm:h-14 sm:w-14 rounded-lg object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Package className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">{item.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {getCategoryName(item.category_id)}
                      {!item.is_active && ' • Inativo'}
                    </p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleEdit(item)}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleDelete(item.id)} disabled={isDeleting}>
                      <Trash2 className="h-3.5 w-3.5" />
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

export default ProdutosAdmin;
