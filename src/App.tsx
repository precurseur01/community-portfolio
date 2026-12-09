import { useState, useEffect } from 'react';
import BrandLoader from './components/BrandLoader';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Contact from './components/Contact';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import PreselectionForm from './components/Pages/PreselectionForm';
import MainLayout from './Layout/MainLayout';
import LegalNotice from './components/Pages/LegalNotice';
import PrivacyPolicy from './components/Pages/PrivacyPolicy';

import Testimonials from './components/Testimonial';
import PartnersMarquee from './components/PartnersMarquee';
import StatsBar from './components/StatsBar';
import PathSwitcher from './components/PathSwitcher';
import ProblemStatement from './components/ProblemStatement';
import AgencyCTA from './components/AgencyCTA';
import NotFound from './components/Pages/NotFound';
import ReceiptGenerator from './components/Pages/ReceiptGenerator';
import ConversionTechniques from './components/Pages/ConversionTechniques';
import GrowthPlaybook from './components/Pages/GrowthPlaybook';
import PsychologyLearning from './components/Pages/psychologyTriggers';
import SuggestionBox from './components/Pages/SuggestionBox';
import CMTrainingHero from './components/CMTrainingHero';
import CurriculumTicker from './components/CurriculumTicker';
import TrainingProblem from './components/TrainingProblem';
import TrainingTransformation from './components/TrainingTransformation';
import TrainingModules from './components/TrainingModules';
import TrainingPricingTeaser from './components/TrainingPricingTeaser';
import TrainingFAQ from './components/TrainingFAQ';
import TrainingFinalCTA from './components/TrainingFinalCTA';
import TrainingScenario from './components/TrainingScenario';
import CMCurriculumPage from './components/Pages/CMCurriculumPage';
import CMProgramsPage from './components/Pages/CMProgramsPage';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AcademyLayout from './components/Academy/AcademyLayout';

import PricingPage from './components/Pages/PricingPage';

function App() {
    const [scrolled, setScrolled] = useState(false);
    const [appLoading, setAppLoading] = useState(true);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {appLoading && <BrandLoader onComplete={() => setAppLoading(false)} />}
            <Router>
                <ScrollToTop trainingVersion="legacy" />
                <Routes>
                    {/* ═══ Pages publiques ═══ */}
                    <Route
                        path="/"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <main>
                                    <CMTrainingHero />
                                    <CurriculumTicker />
                                    <TrainingProblem />
                                    <Testimonials variant="training" />
                                    <TrainingTransformation />
                                    <TrainingModules />
                                    <TrainingScenario />
                                    <PartnersMarquee />
                                    <TrainingPricingTeaser />
                                    <TrainingFAQ />
                                    <TrainingFinalCTA />
                                    <StatsBar variant="training" />
                                    <PathSwitcher to="agency" />
                                </main>
                                <FloatingWhatsAppButton />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/agence"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <main>
                                    <Hero />
                                    <CurriculumTicker
                                        translationKey="agencyTicker"
                                        dotColor="bg-rose-400/50"
                                        glowColor="via-rose-500/15"
                                        borderColor="border-rose-500/15"
                                    />
                                    <ProblemStatement />
                                    <Services agency />
                                    <Testimonials variant="agency" />
                                    <AgencyCTA />
                                    <Contact agency />
                                </main>
                                <FloatingWhatsAppButton />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/about"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <About />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/services"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <Services />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/pricing"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <PricingPage />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/contact"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <Contact />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/projects"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <CaseStudies />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/legal-notice"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <LegalNotice />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/privacy-policy"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <PrivacyPolicy />
                            </MainLayout>
                        }
                    />

                    {/* ═══ Pages protégées (authentification requise) ═══ */}

                    {/* Academy — plateforme e-learning unifiée */}
                    <Route
                        path="/academy"
                        element={
                            <ProtectedRoute>
                                <MainLayout scrolled={scrolled}>
                                    <AcademyLayout />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Legacy redirects */}
                    <Route path="/growth/formation" element={<Navigate to="/academy" replace />} />
                    <Route path="/growth/formation2" element={<Navigate to="/academy" replace />} />

                    {/* Growth — pages marketing/vitrine (PUBLIC) */}
                    <Route
                        path="/growth"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <GrowthPlaybook />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/growth/cm-curriculum"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <CMCurriculumPage />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/growth/cm-programs"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <CMProgramsPage />
                            </MainLayout>
                        }
                    />

                    {/* Growth — modules pédagogiques (PROTÉGÉ) */}
                    <Route
                        path="/growth/Conversion"
                        element={
                            <ProtectedRoute>
                                <MainLayout scrolled={scrolled}>
                                    <ConversionTechniques />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/growth/Psychology"
                        element={
                            <ProtectedRoute>
                                <MainLayout scrolled={scrolled}>
                                    <PsychologyLearning />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/preselection"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <PreselectionForm />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/receipt-generator"
                        element={
                            <ProtectedRoute>
                                <MainLayout scrolled={scrolled}>
                                    <ReceiptGenerator />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/suggestion"
                        element={
                            <MainLayout scrolled={scrolled}>
                                <SuggestionBox />
                            </MainLayout>
                        }
                    />

                    {/* ═══ 404 ═══ */}
                    <Route
                        path="*"
                        element={<NotFound />}
                    />
                </Routes>
            </Router>
        </>
    );
}

export default App;
