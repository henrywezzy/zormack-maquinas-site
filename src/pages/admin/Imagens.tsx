import { useState, useRef } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { useImageUpload } from '@/hooks/useImageUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Copy, Check, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Imagens = () => {
  const { upload, isUploading } = useImageUpload();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      const url = await upload(file);
      if (url) {
        setUploadedImages((prev) => [url, ...prev]);
      }
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      toast({ title: 'URL copiada!' });
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch {
      toast({ title: 'Erro ao copiar URL', variant: 'destructive' });
    }
  };

  return (
    <AdminLayout title="Imagens">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upload de Imagens</CardTitle>
          </CardHeader>
          <CardContent>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="w-full h-32 border-dashed"
              variant="outline"
            >
              {isUploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-8 w-8 animate-spin" />
                  <span>Enviando...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-8 w-8" />
                  <span>Clique para selecionar imagens</span>
                  <span className="text-xs text-muted-foreground">ou arraste arquivos aqui</span>
                </div>
              )}
            </Button>
          </CardContent>
        </Card>

        {uploadedImages.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Imagens Enviadas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {uploadedImages.map((url, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                  <img
                    src={url}
                    alt={`Uploaded ${index + 1}`}
                    className="h-16 w-16 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <Input value={url} readOnly className="text-xs" />
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(url)}
                  >
                    {copiedUrl === url ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-muted-foreground text-center">
              As imagens enviadas ficam disponíveis permanentemente. Copie a URL e use no site.
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default Imagens;
