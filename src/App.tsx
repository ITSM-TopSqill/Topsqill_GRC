import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/Index';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';
import NotFound from './pages/NotFound';

// Service Pages
import ServicesPage from './pages/Services';
import GRCConsultingPage from './pages/services/GRCConsulting';
import AuditPage from './pages/services/Audit';
import VAPTPage from './pages/services/VAPT';
import CybersecurityPage from './pages/services/Cybersecurity';

// Tools Pages
import ToolsPage from './pages/Tools';
import RiskManagementToolsPage from './pages/tools/RiskManagement';
import ComplianceToolsPage from './pages/tools/Compliance';
import SecurityAssessmentToolsPage from './pages/tools/SecurityAssessment';
import GovernanceToolsPage from './pages/tools/Governance';
import AIToolsPage from './pages/tools/AITools';

// Other Pages
import CaseStudiesPage from './pages/CaseStudies';
import BlogPage from './pages/Blog';
import BlogPostPage from './pages/BlogPost';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              
              {/* Service Routes */}
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/grc-consulting" element={<GRCConsultingPage />} />
              <Route path="/services/audit" element={<AuditPage />} />
              <Route path="/services/vapt" element={<VAPTPage />} />
              <Route path="/services/cybersecurity" element={<CybersecurityPage />} />
              
              {/* Tools Routes */}
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/tools/risk-management" element={<RiskManagementToolsPage />} />
              <Route path="/tools/compliance" element={<ComplianceToolsPage />} />
              <Route path="/tools/security-assessment" element={<SecurityAssessmentToolsPage />} />
              <Route path="/tools/governance" element={<GovernanceToolsPage />} />
              <Route path="/tools/ai-tools" element={<AIToolsPage />} />
              
              {/* Other Routes */}
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:id" element={<BlogPostPage />} />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;