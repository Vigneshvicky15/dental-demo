import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import clinicConfig from './config/clinicConfig';
import { LanguageProvider } from './hooks/useLanguage';
import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Treatments from './components/Treatments';
import DoctorProfile from './components/DoctorProfile';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import AppointmentForm from './components/AppointmentForm';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import FloatingActions from './components/FloatingActions';
import TreatmentModal from './components/TreatmentModal';
import NotFound from './components/NotFound';

function isValidHomePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/' || clean === '/index.html';
}

function DentalApp() {
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [preselectedTreatment, setPreselectedTreatment] = useState('');
  const [isNotFound, setIsNotFound] = useState(() => !isValidHomePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setIsNotFound(!isValidHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleGoHome = useCallback((hash = '') => {
    window.history.pushState({}, '', '/' + (typeof hash === 'string' ? hash : ''));
    setIsNotFound(false);
    if (typeof hash === 'string' && hash.startsWith('#')) {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBookTreatment = useCallback((treatmentId) => {
    setSelectedTreatment(null);
    setPreselectedTreatment(treatmentId);
    window.setTimeout(() => {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, []);

  const handleOpenTreatmentById = useCallback((treatmentId) => {
    const found = clinicConfig.treatments.find((item) => item.id === treatmentId);
    if (found) setSelectedTreatment(found);
  }, []);

  if (isNotFound) {
    return <NotFound onGoHome={handleGoHome} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-ink">
      <Preloader />
      <ScrollProgress />
      <Navbar />

      <main className="flex-1">
        <Hero />
        <Treatments
          onSelectTreatment={setSelectedTreatment}
          onQuickBook={handleBookTreatment}
        />
        <DoctorProfile />
        <BeforeAfterSlider />
        <WhyChooseUs />
        <AppointmentForm preselectedTreatment={preselectedTreatment} />
        <FAQ />
        <Contact />
      </main>

      <Footer onOpenTreatmentById={handleOpenTreatmentById} />

      <FloatingActions />
      <MobileBottomBar />

      <TreatmentModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onBookTreatment={handleBookTreatment}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <DentalApp />
      </LanguageProvider>
    </MotionConfig>
  );
}
