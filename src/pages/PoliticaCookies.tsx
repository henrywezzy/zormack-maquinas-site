import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { Cookie, Shield, Settings, Eye, BarChart3, Target } from 'lucide-react';

export default function PoliticaCookies() {
  const handleOpenCookieSettings = () => {
    // Limpar o consentimento para reabrir o banner
    localStorage.removeItem('cookie-consent');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      
      {/* Hero compacto */}
      <section className="pt-24 pb-12 bg-gradient-to-b from-[#1A1A1A] to-[#0A0A0A]">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-12 bg-[#FFC107]"></div>
              <span className="text-[#FFC107] font-semibold text-sm uppercase tracking-wider">Legal</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Política de <span className="text-[#FFC107]">Cookies</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Última atualização: Janeiro de 2026
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="prose prose-invert prose-lg max-w-none">
              
              {/* O que são Cookies */}
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FFC107]/20 rounded-lg flex items-center justify-center">
                    <Cookie className="w-5 h-5 text-[#FFC107]" />
                  </div>
                  1. O que são Cookies?
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Cookies são pequenos arquivos de texto que são armazenados no seu dispositivo (computador, tablet ou celular) quando você visita um site. Eles são amplamente utilizados para fazer os sites funcionarem de maneira mais eficiente, bem como fornecer informações aos proprietários do site.
                </p>
                <p className="text-gray-400 leading-relaxed mt-4">
                  Os cookies permitem que o site reconheça seu dispositivo e lembre de suas preferências, como idioma, tamanho de fonte e outras configurações de exibição, para que você não precise reconfigurá-las a cada visita.
                </p>
              </div>

              {/* Tipos de Cookies */}
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FFC107]/20 rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-[#FFC107]" />
                  </div>
                  2. Tipos de Cookies que Utilizamos
                </h2>
                
                <div className="space-y-6">
                  {/* Necessários */}
                  <div className="bg-[#2A2A2A] rounded-lg p-5 border border-[#3A3A3A]">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="w-5 h-5 text-[#FFC107]" />
                      <h3 className="text-lg font-semibold text-white">Cookies Necessários</h3>
                      <span className="bg-[#FFC107]/20 text-[#FFC107] text-xs font-bold px-2 py-1 rounded">Essenciais</span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      São essenciais para o funcionamento do site. Sem eles, o site não funcionaria corretamente. Incluem cookies que permitem manter você conectado durante a navegação, lembrar itens no carrinho de compras ou preferências de idioma.
                    </p>
                    <div className="mt-3 text-xs text-gray-500">
                      <strong>Exemplos:</strong> Cookies de sessão, preferências de consentimento, configurações de segurança.
                    </div>
                  </div>

                  {/* Análise */}
                  <div className="bg-[#2A2A2A] rounded-lg p-5 border border-[#3A3A3A]">
                    <div className="flex items-center gap-3 mb-3">
                      <BarChart3 className="w-5 h-5 text-[#FFC107]" />
                      <h3 className="text-lg font-semibold text-white">Cookies de Análise</h3>
                      <span className="bg-[#3A3A3A] text-gray-400 text-xs font-bold px-2 py-1 rounded">Opcional</span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      Nos ajudam a entender como os visitantes interagem com nosso site, coletando informações sobre páginas visitadas, tempo de permanência e erros encontrados. Essas informações são usadas para melhorar continuamente nosso site.
                    </p>
                    <div className="mt-3 text-xs text-gray-500">
                      <strong>Exemplos:</strong> Google Analytics, métricas de desempenho, mapas de calor.
                    </div>
                  </div>

                  {/* Marketing */}
                  <div className="bg-[#2A2A2A] rounded-lg p-5 border border-[#3A3A3A]">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="w-5 h-5 text-[#FFC107]" />
                      <h3 className="text-lg font-semibold text-white">Cookies de Marketing</h3>
                      <span className="bg-[#3A3A3A] text-gray-400 text-xs font-bold px-2 py-1 rounded">Opcional</span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      São usados para rastrear visitantes em sites diferentes. A intenção é exibir anúncios relevantes e envolventes para o usuário individual, tornando-os mais valiosos para editores e anunciantes terceiros.
                    </p>
                    <div className="mt-3 text-xs text-gray-500">
                      <strong>Exemplos:</strong> Facebook Pixel, Google Ads, remarketing.
                    </div>
                  </div>
                </div>
              </div>

              {/* Como Gerenciar */}
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FFC107]/20 rounded-lg flex items-center justify-center">
                    <Eye className="w-5 h-5 text-[#FFC107]" />
                  </div>
                  3. Como Gerenciar Cookies
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Você pode controlar e gerenciar cookies de várias maneiras. Lembre-se de que a remoção ou bloqueio de cookies pode afetar sua experiência de usuário e partes do site podem não funcionar corretamente.
                </p>
                
                <div className="space-y-4">
                  <div className="bg-[#2A2A2A] rounded-lg p-4 border border-[#3A3A3A]">
                    <h4 className="text-white font-semibold mb-2">Configurações do Navegador</h4>
                    <p className="text-gray-400 text-sm">
                      A maioria dos navegadores permite controlar cookies através de suas configurações. Você pode configurar seu navegador para recusar todos os cookies ou para indicar quando um cookie está sendo enviado.
                    </p>
                  </div>
                  
                  <div className="bg-[#2A2A2A] rounded-lg p-4 border border-[#3A3A3A]">
                    <h4 className="text-white font-semibold mb-2">Nossas Configurações</h4>
                    <p className="text-gray-400 text-sm mb-3">
                      Você pode alterar suas preferências de cookies a qualquer momento clicando no botão abaixo:
                    </p>
                    <button
                      onClick={handleOpenCookieSettings}
                      className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#1A1A1A] font-bold px-6 py-2 rounded-lg transition-colors inline-flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4" />
                      Gerenciar preferências de cookies
                    </button>
                  </div>
                </div>
              </div>

              {/* Duração dos Cookies */}
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  4. Duração dos Cookies
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Os cookies podem ser classificados quanto à sua duração:
                </p>
                <ul className="text-gray-400 space-y-2 list-disc list-inside">
                  <li><strong className="text-white">Cookies de Sessão:</strong> São temporários e expiram quando você fecha o navegador.</li>
                  <li><strong className="text-white">Cookies Persistentes:</strong> Permanecem no seu dispositivo por um período definido ou até que você os exclua manualmente.</li>
                </ul>
                <p className="text-gray-400 leading-relaxed mt-4">
                  O consentimento de cookies que você nos fornece é válido por 12 meses. Após esse período, solicitaremos seu consentimento novamente.
                </p>
              </div>

              {/* Terceiros */}
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  5. Cookies de Terceiros
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Além dos nossos próprios cookies, também podemos usar cookies de terceiros para relatar estatísticas de uso do site, entregar anúncios e assim por diante. Esses terceiros têm suas próprias políticas de privacidade e podem coletar informações sobre seu comportamento online em diferentes sites.
                </p>
              </div>

              {/* Base Legal */}
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  6. Base Legal
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  O uso de cookies em nosso site está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e o Marco Civil da Internet (Lei nº 12.965/2014). Para cookies não essenciais, solicitamos seu consentimento expresso antes de instalá-los em seu dispositivo.
                </p>
              </div>

              {/* Contato */}
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  7. Contato
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Se você tiver dúvidas sobre nossa Política de Cookies, entre em contato conosco:
                </p>
                <div className="bg-[#0A0A0A] rounded-lg p-4 border border-[#3A3A3A]">
                  <p className="text-white font-semibold">Zormack Máquinas</p>
                  <p className="text-gray-400">E-mail: contato@zormack.com.br</p>
                  <p className="text-gray-400">Telefone: +55 (41) 99716-9262</p>
                  <p className="text-gray-400">Endereço: Rua Ary Claudino Ziemer, 272 - Pinheirinho, Curitiba - PR</p>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
