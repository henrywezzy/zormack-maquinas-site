import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import Index from "@/pages/Index";
import Sobre from "@/pages/Sobre";
import Produtos from "@/pages/Produtos";
import Contato from "@/pages/Contato";
import PoliticaPrivacidade from "@/pages/PoliticaPrivacidade";
import PoliticaCookies from "@/pages/PoliticaCookies";
import TrabalheConosco from "@/pages/TrabalheConosco";
import NotFound from "@/pages/NotFound";
import DynamicProductPage from "@/pages/DynamicProductPage";
import DynamicCategoryPage from "@/pages/DynamicCategoryPage";
import ScrollToTop from "@/components/ScrollToTop";
import CookieBanner from "@/components/CookieBanner";
import AnalyticsProvider from "@/components/AnalyticsProvider";
// Admin pages
import AdminLogin from "@/pages/admin/Login";
import AdminResetPassword from "@/pages/admin/ResetPassword";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminPortfolio from "@/pages/admin/Portfolio";
import AdminMenus from "@/pages/admin/Menus";
import AdminConteudo from "@/pages/admin/Conteudo";
import AdminImagens from "@/pages/admin/Imagens";
import AdminSetores from "@/pages/admin/Setores";
import AdminProdutos from "@/pages/admin/ProdutosAdmin";
import ProtectedRoute from "@/components/admin/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AdminAuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <AnalyticsProvider>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/produtos" element={<Produtos />} />
                <Route path="/contato" element={<Contato />} />
                <Route path="/politica-privacidade" element={<PoliticaPrivacidade />} />
                <Route path="/politica-cookies" element={<PoliticaCookies />} />
                <Route path="/trabalhe-conosco" element={<TrabalheConosco />} />
                {/* Dynamic routes - these fetch from the database */}
                <Route path="/produtos/:categorySlug" element={<DynamicCategoryPage />} />
                <Route path="/produtos/:categorySlug/:productSlug" element={<DynamicProductPage />} />
                {/* Admin Routes */}
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/reset-password" element={<AdminResetPassword />} />
                <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
                <Route path="/admin/setores" element={<ProtectedRoute><AdminSetores /></ProtectedRoute>} />
                <Route path="/admin/produtos" element={<ProtectedRoute><AdminProdutos /></ProtectedRoute>} />
                <Route path="/admin/portfolio" element={<ProtectedRoute><AdminPortfolio /></ProtectedRoute>} />
                <Route path="/admin/menus" element={<ProtectedRoute><AdminMenus /></ProtectedRoute>} />
                <Route path="/admin/conteudo" element={<ProtectedRoute><AdminConteudo /></ProtectedRoute>} />
                <Route path="/admin/imagens" element={<ProtectedRoute><AdminImagens /></ProtectedRoute>} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <CookieBanner />
            </AnalyticsProvider>
          </BrowserRouter>
        </TooltipProvider>
      </AdminAuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
