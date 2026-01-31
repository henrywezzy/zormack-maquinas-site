import { useState, useRef } from 'react';
import { Briefcase, Users, TrendingUp, Heart, Upload, Send, FileText, X, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useCsrfToken } from '@/hooks/useCsrfToken';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

// Security: Rate limiting for career submissions
const MAX_SUBMISSIONS_PER_HOUR = 3;
const MAX_SUBMISSIONS_PER_DAY = 5;

interface SubmissionAttempt {
  timestamp: number;
}

const careerFormSchema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
  email: z.string().trim().email("Email inválido").max(255, "Email muito longo"),
  telefone: z.string().trim().min(1, "Telefone é obrigatório").max(30, "Telefone muito longo"),
  cargo: z.string().min(1, "Selecione uma área de interesse"),
  mensagem: z.string().max(5000, "Mensagem muito longa").optional(),
});

export default function TrabalheConosco() {
  const { toast } = useToast();
  const { getToken, getHeaders, isReady } = useCsrfToken();

  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submissionAttemptsRef = useRef<SubmissionAttempt[]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cargo: '',
    mensagem: ''
  });

  // Security: Check rate limit for submissions
  const checkSubmissionRateLimit = (): { allowed: boolean; message?: string } => {
    const now = Date.now();
    const oneHourAgo = now - 3600000; // 1 hour
    const oneDayAgo = now - 86400000; // 24 hours

    // Clean old attempts
    submissionAttemptsRef.current = submissionAttemptsRef.current.filter(
      (attempt) => attempt.timestamp > oneDayAgo
    );

    // Count submissions in last hour
    const submissionsLastHour = submissionAttemptsRef.current.filter(
      (attempt) => attempt.timestamp > oneHourAgo
    ).length;

    if (submissionsLastHour >= MAX_SUBMISSIONS_PER_HOUR) {
      return {
        allowed: false,
        message: 'Limite de candidaturas por hora excedido. Tente novamente mais tarde.',
      };
    }

    // Count submissions in last 24 hours
    const submissionsLastDay = submissionAttemptsRef.current.length;

    if (submissionsLastDay >= MAX_SUBMISSIONS_PER_DAY) {
      return {
        allowed: false,
        message: 'Limite de candidaturas por dia excedido. Tente novamente amanhã.',
      };
    }

    return { allowed: true };
  };

  const recordSubmissionAttempt = (): void => {
    submissionAttemptsRef.current.push({ timestamp: Date.now() });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Security: Verificar CSRF token
    if (!isReady) {
      toast({
        title: 'Erro de segurança',
        description: 'Por favor, recarregue a página.',
        variant: "destructive"
      });
      return;
    }
    
    // Security: Check rate limit before processing
    const rateLimitCheck = checkSubmissionRateLimit();
    if (!rateLimitCheck.allowed) {
      toast({
        title: t('common.error'),
        description: rateLimitCheck.message || 'Limite de requisições excedido. Tente novamente mais tarde.',
        variant: "destructive"
      });
      return;
    }
    
    // Validação com Zod
    const validation = careerFormSchema.safeParse(formData);
    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast({
        title: t('common.validationError'),
        description: firstError.message,
        variant: "destructive"
      });
      return;
    }

    if (!selectedFile) {
      toast({
        title: t('careers.resumeRequired'),
        description: t('careers.resumeRequiredDesc'),
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    recordSubmissionAttempt();

    try {
      // 1. Upload do currículo para o storage
      const fileExt = selectedFile.name.split('.').pop();
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substring(2, 15);
      const filePath = `${timestamp}-${randomStr}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('curriculos')
        .upload(filePath, selectedFile, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        if (process.env.NODE_ENV === 'development') {
          console.error('Resume upload error:', uploadError);
        }
        throw new Error('Erro ao enviar currículo');
      }

      // 2. Enviar dados para a edge function
      const { data, error } = await supabase.functions.invoke('send-career-email', {
        body: {
          name: formData.nome,
          email: formData.email,
          phone: formData.telefone,
          area: formData.cargo,
          message: formData.mensagem || undefined,
          resumeFileName: selectedFile.name,
          resumePath: filePath,
          _csrf: getToken() // Security: CSRF token
        },
        headers: getHeaders() // Security: CSRF header
      });

      if (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error('Career email function error:', error);
        }
        throw new Error('Erro ao enviar candidatura');
      }

      toast({
        title: t('careers.successTitle'),
        description: t('careers.successDesc'),
      });

      // Limpar formulário
      setFormData({ nome: '', email: '', telefone: '', cargo: '', mensagem: '' });
      setFileName('');
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Career submission error:', error);
      }
      toast({
        title: t('careers.submitError'),
        description: t('careers.submitErrorDesc'),
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tamanho (5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: t('careers.fileTooLarge'),
          description: t('careers.fileTooLargeDesc'),
          variant: "destructive"
        });
        return;
      }
      
      // Validar tipo de arquivo
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        toast({
          title: t('careers.invalidFileType'),
          description: t('careers.invalidFileTypeDesc'),
          variant: "destructive"
        });
        return;
      }
      
      setFileName(file.name);
      setSelectedFile(file);
    }
  };

  const removeFile = () => {
    setFileName('');
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const beneficios = [
    { icon: Briefcase, titulo: t('careers.growth'), descricao: t('careers.growthDesc') },
    { icon: Users, titulo: t('careers.environment'), descricao: t('careers.environmentDesc') },
    { icon: TrendingUp, titulo: t('careers.expansion'), descricao: t('careers.expansionDesc') },
    { icon: Heart, titulo: t('careers.appreciation'), descricao: t('careers.appreciationDesc') },
  ];

  const areas = [
    t('areas.mechanical'),
    t('areas.production'),
    t('areas.welding'),
    t('areas.machining'),
    t('areas.maintenance'),
    t('areas.administrative'),
    t('areas.commercial'),
    t('areas.logistics'),
    t('areas.other')
  ];

  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t('careers.title')} <span className="text-[#FFC107]">{t('careers.highlight')}</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              {t('careers.subtitle')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Por que trabalhar conosco */}
      <section className="py-16 md:py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-1 w-12 bg-[#FFC107]"></div>
                <span className="text-[#FFC107] font-semibold text-sm uppercase tracking-wider">{t('careers.label')}</span>
                <div className="h-1 w-12 bg-[#FFC107]"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t('careers.whyTitle')} <span className="text-[#FFC107]">{t('careers.whyHighlight')}</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                {t('careers.whySubtitle')}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {beneficios.map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-[#2A2A2A] rounded-xl p-6 border border-[#3A3A3A] hover:border-[#FFC107]/50 transition-all duration-300 h-full text-center group">
                  <div className="w-16 h-16 bg-[#FFC107]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#FFC107]/20 transition-colors">
                    <item.icon className="w-8 h-8 text-[#FFC107]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.titulo}</h3>
                  <p className="text-gray-400 text-sm">{item.descricao}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário de Candidatura */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <div className="bg-[#1A1A1A] rounded-2xl p-8 md:p-12 border border-[#3A3A3A]">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {t('careers.formTitle')} <span className="text-[#FFC107]">{t('careers.formHighlight')}</span>
                </h2>
                <p className="text-gray-400">
                  {t('careers.formSubtitle')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">{t('careers.fullName')} *</label>
                    <Input
                      name="nome"
                      value={formData.nome}
                      onChange={handleChange}
                      required
                      placeholder={t('careers.fullName')}
                      className="bg-[#2A2A2A] border-[#3A3A3A] text-white placeholder:text-gray-500 focus:border-[#FFC107]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">{t('contact.email')} *</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="seu@email.com"
                      className="bg-[#2A2A2A] border-[#3A3A3A] text-white placeholder:text-gray-500 focus:border-[#FFC107]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">{t('careers.phoneRequired')} *</label>
                    <Input
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleChange}
                      required
                      placeholder="(00) 00000-0000"
                      className="bg-[#2A2A2A] border-[#3A3A3A] text-white placeholder:text-gray-500 focus:border-[#FFC107]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">{t('careers.areaOfInterest')} *</label>
                    <select
                      name="cargo"
                      value={formData.cargo}
                      onChange={handleChange}
                      required
                      className="w-full h-10 bg-[#2A2A2A] border border-[#3A3A3A] rounded-md px-3 text-white focus:border-[#FFC107] focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20"
                    >
                      <option value="" className="text-gray-500">{t('careers.selectArea')}</option>
                      {areas.map((area) => (
                        <option key={area} value={area} className="text-white bg-[#2A2A2A]">
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Upload de Currículo */}
                <div>
                  <label className="block text-gray-400 text-sm mb-2">{t('careers.resume')} *</label>
                  <div className="relative">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      required
                      className="hidden"
                      id="curriculo"
                    />
                    
                    {!fileName ? (
                      <label
                        htmlFor="curriculo"
                        className="flex flex-col items-center justify-center w-full h-32 bg-[#2A2A2A] border-2 border-dashed border-[#3A3A3A] rounded-lg cursor-pointer hover:border-[#FFC107]/50 transition-colors"
                      >
                        <Upload className="w-10 h-10 text-[#FFC107]/50 mb-2" />
                        <span className="text-gray-400 text-sm">{t('careers.uploadResume')}</span>
                        <span className="text-gray-500 text-xs mt-1">{t('careers.maxSize')}</span>
                      </label>
                    ) : (
                      <div className="flex items-center justify-between w-full bg-[#2A2A2A] border border-[#FFC107]/50 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                          <FileText className="w-8 h-8 text-[#FFC107]" />
                          <div>
                            <p className="text-white text-sm font-medium">{fileName}</p>
                            <p className="text-gray-500 text-xs">{t('careers.fileSelected')}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="p-2 hover:bg-[#3A3A3A] rounded-lg transition-colors"
                        >
                          <X className="w-5 h-5 text-gray-400 hover:text-red-400" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">{t('careers.messageOptional')}</label>
                  <textarea
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    rows={4}
                    placeholder={t('careers.messagePlaceholder')}
                    className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:border-[#FFC107] focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] font-bold py-6 text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      {t('careers.submitting')}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      {t('careers.submit')}
                    </>
                  )}
                </Button>

                <p className="text-gray-500 text-xs text-center">
                  {t('careers.privacyNotice')}{' '}
                  <a href="/politica-privacidade" className="text-[#FFC107] hover:underline">
                    {t('footer.privacyPolicy')}
                  </a>
                </p>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
