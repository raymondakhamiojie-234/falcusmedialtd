import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Seo from './components/Seo';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

// The audit form loads on demand. Pages are bundled (they are small) so route changes never shift the layout.
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import CompanyPage from './pages/CompanyPage';
const FreeAuditModal = lazy(() => import('./components/FreeAuditModal'));

export default function App() {
  const [auditOpen, setAuditOpen] = useState(false);
  const openAudit = () => setAuditOpen(true);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Seo />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-foreground">
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navbar onOpenAuditModal={openAudit} />
        <main id="main" className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes>
              <Route path="/" element={<HomePage onOpenAuditModal={openAudit} />} />
              <Route path="/about" element={<AboutPage onOpenAuditModal={openAudit} />} />
              <Route path="/services" element={<ServicesPage onOpenAuditModal={openAudit} />} />
              <Route path="/case-studies" element={<CaseStudiesPage onOpenAuditModal={openAudit} />} />
              <Route path="/blog" element={<BlogPage onOpenAuditModal={openAudit} />} />
              <Route path="/blog/:slug" element={<BlogPostPage onOpenAuditModal={openAudit} />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/company" element={<CompanyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<HomePage onOpenAuditModal={openAudit} />} />
            </Routes>
          </Suspense>
        </main>
        <Footer onOpenAuditModal={openAudit} />
        {auditOpen && (
          <Suspense fallback={null}>
            <FreeAuditModal isOpen={auditOpen} onClose={() => setAuditOpen(false)} />
          </Suspense>
        )}
      </div>
    </BrowserRouter>
  );
}
