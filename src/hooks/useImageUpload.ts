import { useState, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

// Security: Allowed image types and max file size
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Security: Rate limiting configuration
const MAX_UPLOADS_PER_HOUR = 10;
const MAX_UPLOADS_PER_DAY = 50;

interface UploadAttempt {
  timestamp: number;
}

export const useImageUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const uploadAttemptsRef = useRef<UploadAttempt[]>([]);

  // Security: Check rate limit for uploads
  const checkRateLimit = (): { allowed: boolean; message?: string; retryAfter?: number } => {
    const now = Date.now();
    const oneHourAgo = now - 3600000; // 1 hour
    const oneDayAgo = now - 86400000; // 24 hours

    // Clean old attempts
    uploadAttemptsRef.current = uploadAttemptsRef.current.filter(
      (attempt) => attempt.timestamp > oneDayAgo
    );

    // Count uploads in last hour
    const uploadsLastHour = uploadAttemptsRef.current.filter(
      (attempt) => attempt.timestamp > oneHourAgo
    ).length;

    if (uploadsLastHour >= MAX_UPLOADS_PER_HOUR) {
      const oldestAttempt = uploadAttemptsRef.current.find(
        (attempt) => attempt.timestamp > oneHourAgo
      );
      const retryAfter = oldestAttempt
        ? Math.ceil((oldestAttempt.timestamp + 3600000 - now) / 1000)
        : 3600;

      return {
        allowed: false,
        message: `Limite de uploads por hora excedido. Tente novamente em ${retryAfter} segundos.`,
        retryAfter,
      };
    }

    // Count uploads in last 24 hours
    const uploadsLastDay = uploadAttemptsRef.current.length;

    if (uploadsLastDay >= MAX_UPLOADS_PER_DAY) {
      const oldestAttempt = uploadAttemptsRef.current[0];
      const retryAfter = oldestAttempt
        ? Math.ceil((oldestAttempt.timestamp + 86400000 - now) / 1000)
        : 86400;

      return {
        allowed: false,
        message: `Limite de uploads por dia excedido. Tente novamente em ${Math.ceil(retryAfter / 3600)} horas.`,
        retryAfter,
      };
    }

    return { allowed: true };
  };

  const recordUploadAttempt = (): void => {
    uploadAttemptsRef.current.push({ timestamp: Date.now() });
  };

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { 
        valid: false, 
        error: 'Tipo de arquivo não permitido. Use: JPEG, PNG, WebP, GIF ou SVG.' 
      };
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return { 
        valid: false, 
        error: 'Arquivo muito grande. O tamanho máximo é 5MB.' 
      };
    }

    // Validate file size minimum (prevent empty files)
    if (file.size < 100) {
      return { 
        valid: false, 
        error: 'Arquivo muito pequeno ou vazio.' 
      };
    }

    // Validate file extension matches type (prevent extension spoofing)
    const fileExt = file.name.split('.').pop()?.toLowerCase();
    const validExtensions: Record<string, string[]> = {
      'image/jpeg': ['jpg', 'jpeg'],
      'image/png': ['png'],
      'image/webp': ['webp'],
      'image/gif': ['gif'],
      'image/svg+xml': ['svg'],
    };

    const allowedExts = validExtensions[file.type] || [];
    if (!fileExt || !allowedExts.includes(fileExt)) {
      return { 
        valid: false, 
        error: 'Extensão do arquivo não corresponde ao tipo.' 
      };
    }

    return { valid: true };
  };

  const upload = async (file: File): Promise<string | null> => {
    // Security: Check rate limit before attempting upload
    const rateLimitCheck = checkRateLimit();
    if (!rateLimitCheck.allowed) {
      toast({ 
        title: 'Limite excedido', 
        description: rateLimitCheck.message || 'Muitas requisições. Tente novamente mais tarde.', 
        variant: 'destructive' 
      });
      return null;
    }

    // Security: Validate file before upload
    const validation = validateFile(file);
    if (!validation.valid) {
      toast({ 
        title: 'Erro de validação', 
        description: validation.error, 
        variant: 'destructive' 
      });
      return null;
    }

    setIsUploading(true);
    recordUploadAttempt();

    try {
      const fileExt = file.name.split('.').pop()?.toLowerCase();
      // Security: Use cryptographic-safe random filename
      const randomBytes = crypto.getRandomValues(new Uint8Array(16));
      const randomHex = Array.from(randomBytes).map(b => b.toString(16).padStart(2, '0')).join('');
      const fileName = `${Date.now()}-${randomHex}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('site-images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false, // Security: Never overwrite existing files
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('site-images').getPublicUrl(fileName);

      toast({ title: 'Imagem enviada com sucesso!' });
      return data.publicUrl;
    } catch (error) {
      // Security: Generic error message to avoid leaking internal details
      if (process.env.NODE_ENV === 'development') {
        console.error('Upload error:', error);
      }
      toast({ 
        title: 'Erro ao enviar imagem', 
        description: 'Não foi possível enviar a imagem. Tente novamente.', 
        variant: 'destructive' 
      });
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const remove = async (url: string): Promise<boolean> => {
    try {
      // Security: Validate URL before extracting path
      if (!url || typeof url !== 'string') {
        return false;
      }

      const path = url.split('/').pop();
      if (!path || path.includes('..') || path.includes('/')) {
        // Security: Prevent path traversal attacks
        return false;
      }

      const { error } = await supabase.storage.from('site-images').remove([path]);

      if (error) throw error;

      toast({ title: 'Imagem removida com sucesso!' });
      return true;
    } catch (error) {
      // Security: Generic error message
      if (process.env.NODE_ENV === 'development') {
        console.error('Remove error:', error);
      }
      toast({ 
        title: 'Erro ao remover imagem', 
        description: 'Não foi possível remover a imagem. Tente novamente.', 
        variant: 'destructive' 
      });
      return false;
    }
  };

  return { upload, remove, isUploading, validateFile };
};
