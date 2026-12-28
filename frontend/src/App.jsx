import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ReceiptPreloader from './components/animations/ReceiptPreloader';
import SmoothScroll from './components/animations/SmoothScroll';
import { ServiceTransitionProvider } from './components/animations/SplitCurtainTransition';
import Home from './pages/Home';

const BacklogAccounting = lazy(() => import('./pages/BacklogAccounting'));
const PayrollOutsourcing = lazy(() => import('./pages/PayrollOutsourcing'));
const CfoServices = lazy(() => import('./pages/CfoServices'));
const ExternalAudit = lazy(() => import('./pages/ExternalAudit'));
const InternalAudit = lazy(() => import('./pages/InternalAudit'));
const CorporateTaxRegistration = lazy(() => import('./pages/CorporateTaxRegistration'));
const CorporateTaxFiling = lazy(() => import('./pages/CorporateTaxFiling'));
const VatConsultancy = lazy(() => import('./pages/VatConsultancy'));
const VatExciseRegistration = lazy(() => import('./pages/VatExciseRegistration'));
const Insights = lazy(() => import('./pages/Insights'));
const BusinessSetupInUae = lazy(() => import('./pages/BusinessSetupInUae'));
const UaeTaxManagement = lazy(() => import('./pages/UaeTaxManagement'));
const ZohoIntegration = lazy(() => import('./pages/ZohoIntegration'));
const CustomizedBackOffice = lazy(() => import('./pages/CustomizedBackOffice'));
const UaePackages = lazy(() => import('./pages/UaePackages'));
const GlobalPackages = lazy(() => import('./pages/GlobalPackages'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const EInvoicing = lazy(() => import('./pages/EInvoicing'));
const EInvoicingReadiness = lazy(() => import('./pages/EInvoicingReadiness'));
const EInvoicingCompliance = lazy(() => import('./pages/EInvoicingCompliance'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [introReady, setIntroReady] = useState(false);

  const handleHeroStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <ReceiptPreloader onHeroStart={handleHeroStart} />
        <ScrollManager />
        <SmoothScroll>
          <ServiceTransitionProvider>
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<Home introReady={introReady} />} />
                <Route path="/services/backlog-accounting" element={<BacklogAccounting />} />
                <Route path="/services/payroll-outsourcing" element={<PayrollOutsourcing />} />
                <Route path="/services/cfo-services" element={<CfoServices />} />
                <Route path="/services/external-audit" element={<ExternalAudit />} />
                <Route path="/services/internal-audit" element={<InternalAudit />} />
                <Route
                  path="/services/corporate-tax-registration"
                  element={<CorporateTaxRegistration />}
                />
                <Route path="/services/corporate-tax-filing" element={<CorporateTaxFiling />} />
                <Route path="/services/vat-consultancy" element={<VatConsultancy />} />
                <Route
                  path="/services/vat-excise-registration"
                  element={<VatExciseRegistration />}
                />
                <Route path="/dubai-tax-insights" element={<Insights />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/business-setup-in-uae" element={<BusinessSetupInUae />} />
                <Route path="/business-setup-in-dubai" element={<BusinessSetupInUae />} />
                <Route path="/uae-tax-management" element={<UaeTaxManagement />} />
                <Route path="/zoho-integration" element={<ZohoIntegration />} />
                <Route
                  path="/customized-back-office-solutions"
                  element={<CustomizedBackOffice />}
                />
                <Route path="/uae-packages" element={<UaePackages />} />
                <Route path="/global-packages" element={<GlobalPackages />} />
                <Route path="/international-packages" element={<GlobalPackages />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/contact" element={<Navigate to="/#contact" replace />} />
                <Route path="/services/e-invoicing" element={<EInvoicing />} />
                <Route path="/services/e-invoicing-readiness" element={<EInvoicingReadiness />} />
                <Route path="/services/e-invoicing-compliance" element={<EInvoicingCompliance />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ServiceTransitionProvider>
        </SmoothScroll>
      </BrowserRouter>
    </HelmetProvider>
  );
}
