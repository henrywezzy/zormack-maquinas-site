import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Contato() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    mensagem: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: t('contact.successTitle'),
      description: t('contact.successDesc'),
    });
    setFormData({ nome: '', email: '', telefone: '', empresa: '', mensagem: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contatos = [
    { icon: Phone, titulo: t('contact.phone'), info: '+55 (41) 99716-9262', sub: t('contact.hoursInfo') },
    { icon: Mail, titulo: t('contact.email'), info: 'contato@zormack.com.br', sub: t('contact.responseTime') },
    { icon: MapPin, titulo: t('contact.address'), info: 'Rua Ary Claudino Ziemer, 272', sub: 'Pinheirinho - Curitiba, PR' },
    { icon: Clock, titulo: t('contact.hours'), info: t('contact.hoursInfo'), sub: t('contact.hoursSub') },
  ];

  return (
    <div className="min-h-screen bg-[#2A2A2A]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 bg-gradient-to-b from-[#1A1A1A] to-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t('contact.title')} <span className="text-[#FFC107]">{t('contact.highlight')}</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              {t('contact.subtitle')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contato Info + Formulário */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info Cards */}
            <div>
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                  {t('contact.infoTitle')} <span className="text-[#FFC107]">{t('contact.highlight')}</span>
                </h2>
              </ScrollReveal>
              <div className="grid sm:grid-cols-2 gap-6">
                {contatos.map((item, index) => (
                  <ScrollReveal key={index} delay={index * 100}>
                    <div className="bg-[#1A1A1A] rounded-xl p-6 border border-[#3A3A3A] hover:border-[#FFC107]/50 transition-all duration-300 h-full">
                      <div className="w-12 h-12 bg-[#FFC107]/10 rounded-lg flex items-center justify-center mb-4">
                        <item.icon className="w-6 h-6 text-[#FFC107]" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">{item.titulo}</h3>
                      <p className="text-[#FFC107] font-medium">{item.info}</p>
                      <p className="text-gray-500 text-sm">{item.sub}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Mapa placeholder */}
              <ScrollReveal delay={400}>
                <div className="mt-8 bg-[#1A1A1A] rounded-xl border border-[#3A3A3A] h-64 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-[#FFC107]/50 mx-auto mb-4" />
                    <p className="text-gray-500">{t('contact.mapPlaceholder')}</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Formulário */}
            <ScrollReveal direction="right" delay={200}>
              <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#3A3A3A]">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  {t('contact.formTitle')} <span className="text-[#FFC107]">{t('contact.formHighlight')}</span>
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">{t('contact.name')} *</label>
                      <Input
                        name="nome"
                        value={formData.nome}
                        onChange={handleChange}
                        required
                        placeholder={t('contact.name')}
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
                      <label className="block text-gray-400 text-sm mb-2">{t('contact.phone')}</label>
                      <Input
                        name="telefone"
                        value={formData.telefone}
                        onChange={handleChange}
                        placeholder="(00) 00000-0000"
                        className="bg-[#2A2A2A] border-[#3A3A3A] text-white placeholder:text-gray-500 focus:border-[#FFC107]"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">{t('contact.company')}</label>
                      <Input
                        name="empresa"
                        value={formData.empresa}
                        onChange={handleChange}
                        placeholder={t('contact.company')}
                        className="bg-[#2A2A2A] border-[#3A3A3A] text-white placeholder:text-gray-500 focus:border-[#FFC107]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">{t('contact.message')} *</label>
                    <textarea
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder={t('contact.messagePlaceholder')}
                      className="w-full bg-[#2A2A2A] border border-[#3A3A3A] rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:border-[#FFC107] focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 resize-none"
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] font-bold py-6 text-lg transition-all duration-300"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    {t('contact.submit')}
                  </Button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
