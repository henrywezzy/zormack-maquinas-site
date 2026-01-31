import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { useCsrfToken } from '@/hooks/useCsrfToken';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

// Schema de validação com Zod
const contactSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
  company: z.string().trim().max(100, "Nome da empresa muito longo").optional().or(z.literal('')),
  email: z.string().trim().email("Email inválido").max(255, "Email muito longo"),
  phone: z.string().trim().max(30, "Telefone muito longo").optional().or(z.literal('')),
  message: z.string().trim().min(1, "Mensagem é obrigatória").max(5000, "Mensagem muito longa")
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { elementRef, isVisible } = useScrollReveal();
  const { t } = useLanguage();
  const { toast } = useToast();
  const { getToken, getHeaders, isReady } = useCsrfToken();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  });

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
    
    // Validação com Zod
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const firstError = result.error.errors[0];
      toast({
        title: t('common.validationError'),
        description: firstError.message,
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          ...result.data,
          _csrf: getToken() // Incluir CSRF token no body
        },
        headers: getHeaders() // Incluir header CSRF
      });

      if (error) {
        throw error;
      }

      toast({
        title: t('common.messageSent'),
        description: t('common.messageSentDesc'),
      });

      // Limpar formulário após sucesso
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Contact form error:', error);
      }
      toast({
        title: t('common.sendError'),
        description: t('common.sendErrorDesc'),
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section
      id="contact"
      ref={elementRef}
      className="py-24 bg-[#1A1A1A] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, #FFC107 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'scroll-reveal-active' : ''}`}>
          <div className="inline-block mb-4">
            <span className="text-[#FFC107] font-bold text-sm tracking-widest uppercase">{t('contactSection.label')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('contactSection.title1')}<br />{t('contactSection.title2')}
          </h2>
          <div className="w-24 h-1 bg-[#FFC107] mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            {t('contactSection.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className={`lg:col-span-2 scroll-reveal scroll-reveal-delay-100 ${isVisible ? 'scroll-reveal-active' : ''}`}>
            <form onSubmit={handleSubmit} className="bg-[#2A2A2A] border border-[#3A3A3A] p-8 rounded-lg">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-white font-semibold mb-2">{t('contactSection.fullName')}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-[#1A1A1A] border border-[#3A3A3A] text-white px-4 py-3 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors duration-300 disabled:opacity-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2">{t('contactSection.company')}</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-[#1A1A1A] border border-[#3A3A3A] text-white px-4 py-3 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors duration-300 disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-white font-semibold mb-2">{t('contactSection.email')}</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-[#1A1A1A] border border-[#3A3A3A] text-white px-4 py-3 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors duration-300 disabled:opacity-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2">{t('contactSection.phone')}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-[#1A1A1A] border border-[#3A3A3A] text-white px-4 py-3 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors duration-300 disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">{t('contactSection.describeProject')}</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  rows={6}
                  className="w-full bg-[#1A1A1A] border border-[#3A3A3A] text-white px-4 py-3 rounded-lg focus:border-[#FFC107] focus:outline-none transition-colors duration-300 resize-none disabled:opacity-50"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-[#FFC107]/50 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
              {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t('common.submitting')}
                  </>
                ) : (
                  <>
                    {t('contactSection.submit')}
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className={`space-y-6 scroll-reveal scroll-reveal-delay-200 ${isVisible ? 'scroll-reveal-active' : ''}`}>
            <div className="bg-[#2A2A2A] border border-[#3A3A3A] p-6 rounded-lg hover:border-[#FFC107] transition-colors duration-300">
              <div className="bg-[#FFC107] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-[#1A1A1A]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{t('contactSection.phoneLabel')}</h3>
              <p className="text-gray-400">+55 (41) 99716-9262</p>
            </div>

            <div className="bg-[#2A2A2A] border border-[#3A3A3A] p-6 rounded-lg hover:border-[#FFC107] transition-colors duration-300">
              <div className="bg-[#FFC107] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-[#1A1A1A]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{t('contactSection.emailLabel')}</h3>
              <p className="text-gray-400">contato@zormack.com.br</p>
            </div>

            <div className="bg-[#2A2A2A] border border-[#3A3A3A] p-6 rounded-lg hover:border-[#FFC107] transition-colors duration-300">
              <div className="bg-[#FFC107] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-[#1A1A1A]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{t('contactSection.locationLabel')}</h3>
              <p className="text-gray-400">{t('contactSection.locationAddress1')}</p>
              <p className="text-gray-400">{t('contactSection.locationAddress2')}</p>
            </div>

            <div className="bg-gradient-to-br from-[#FFC107] to-[#FFB300] p-6 rounded-lg text-center">
              <p className="text-[#1A1A1A] font-bold text-lg mb-2">{t('contactSection.businessHours')}</p>
              <p className="text-[#1A1A1A]">{t('contactSection.weekdays')}</p>
              <p className="text-[#1A1A1A] text-2xl font-bold mt-2">{t('contactSection.hours')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
