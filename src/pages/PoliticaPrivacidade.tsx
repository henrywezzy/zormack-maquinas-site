import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export default function PoliticaPrivacidade() {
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
              Política de <span className="text-[#FFC107]">Privacidade</span>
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
              
              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  1. Introdução
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  A Zormack Máquinas ("nós", "nosso" ou "empresa") está comprometida em proteger a privacidade dos visitantes do nosso site. Esta Política de Privacidade explica como coletamos, usamos, armazenamos e protegemos suas informações pessoais quando você visita nosso site ou entra em contato conosco.
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  2. Informações que Coletamos
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Podemos coletar os seguintes tipos de informações:
                </p>
                <ul className="text-gray-400 space-y-2 list-disc list-inside">
                  <li><strong className="text-white">Informações de Contato:</strong> Nome, e-mail, telefone e empresa, quando você preenche nosso formulário de contato.</li>
                  <li><strong className="text-white">Informações de Navegação:</strong> Dados sobre como você interage com nosso site, incluindo páginas visitadas e tempo de permanência.</li>
                  <li><strong className="text-white">Informações Técnicas:</strong> Endereço IP, tipo de navegador, dispositivo utilizado e sistema operacional.</li>
                </ul>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  3. Como Usamos Suas Informações
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Utilizamos suas informações para:
                </p>
                <ul className="text-gray-400 space-y-2 list-disc list-inside">
                  <li>Responder às suas solicitações e fornecer informações sobre nossos produtos e serviços</li>
                  <li>Melhorar a experiência de navegação em nosso site</li>
                  <li>Enviar comunicações relevantes sobre nossos produtos (mediante consentimento)</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                </ul>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  4. Proteção de Dados
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Nossos sistemas são regularmente atualizados e monitorados para garantir a segurança dos dados.
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  5. Compartilhamento de Dados
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing. Podemos compartilhar informações apenas quando necessário para cumprir obrigações legais ou proteger nossos direitos legais.
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  6. Seus Direitos
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
                </p>
                <ul className="text-gray-400 space-y-2 list-disc list-inside">
                  <li>Acessar seus dados pessoais que possuímos</li>
                  <li>Solicitar a correção de dados incompletos ou incorretos</li>
                  <li>Solicitar a exclusão de seus dados pessoais</li>
                  <li>Revogar o consentimento a qualquer momento</li>
                  <li>Solicitar a portabilidade dos dados</li>
                </ul>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  7. Cookies
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Nosso site pode utilizar cookies para melhorar sua experiência de navegação. Cookies são pequenos arquivos de texto armazenados em seu dispositivo que nos ajudam a entender como você usa nosso site. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar algumas funcionalidades do site.
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  8. Contato
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Se você tiver dúvidas sobre esta Política de Privacidade ou desejar exercer seus direitos, entre em contato conosco:
                </p>
                <div className="bg-[#0A0A0A] rounded-lg p-4 border border-[#3A3A3A]">
                  <p className="text-white font-semibold">Zormack Máquinas</p>
                  <p className="text-gray-400">E-mail: contato@zormack.com.br</p>
                  <p className="text-gray-400">Telefone: +55 (41) 99716-9262</p>
                  <p className="text-gray-400">Endereço: Rua Ary Claudino Ziemer, 272 - Pinheirinho, Curitiba - PR</p>
                </div>
              </div>

              <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#FFC107]"></div>
                  9. Alterações nesta Política
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Reservamo-nos o direito de atualizar esta Política de Privacidade a qualquer momento. Quaisquer alterações serão publicadas nesta página com a data de atualização revisada. Recomendamos que você revise esta política periodicamente.
                </p>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
