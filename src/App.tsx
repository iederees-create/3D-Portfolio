import { Suspense, lazy, useEffect, useId, useState } from 'react';
import { Routes, Route, NavLink, Link, Navigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, Twitter, Instagram, X, Youtube } from 'lucide-react';

import NextGenWebsAssistant from './NextGenWebsAssistant';
import ThemePicker from './components/ThemePicker';
import BrandLogo from './components/BrandLogo';
import MemberSignup from './components/MemberSignup';
import { useMember } from './contexts/MemberContext';
import { useCan3D, useFinePointer } from './hooks/useCapabilities';
import ErrorBoundary from './components/ErrorBoundary';
import { useAnalytics } from './hooks/useAnalytics';

// Pages: Home loads eagerly; every other route is split into its own chunk so the
// three.js / physics libraries only download where a page actually uses them.
import HomePage from './pages/HomePage';
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const DevelopmentPage = lazy(() => import('./pages/DevelopmentPage'));
const BlogIndexPage = lazy(() => import('./pages/BlogIndexPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CredentialsPage = lazy(() => import('./pages/CredentialsPage'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const LeadResearchProjectPage = lazy(() => import('./pages/projects/LeadResearchProjectPage'));
const QAOperationsReviewPage = lazy(() => import('./pages/services/QAOperationsReviewPage'));
const SapArchiveLandingPage = lazy(() => import('./pages/sap-archive/SapArchiveLandingPage'));
const SapArchiveQuizPage = lazy(() => import('./pages/sap-archive/SapArchiveQuizPage'));
const SapArchiveGuidePage = lazy(() => import('./pages/sap-archive/SapArchiveGuidePage'));
const SapArchiveBookPage = lazy(() => import('./pages/sap-archive/SapArchiveBookPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

// Optional chrome that renders WebGL or is only for fun: loaded on demand.
const CustomCursor = lazy(() => import('./components/CustomCursor'));
const MiniGame = lazy(() => import('./components/MiniGame'));
const TerminalEasterEgg = lazy(() => import('./components/TerminalEasterEgg'));
const BackdropParticles = lazy(() => import('./components/3d/BackdropParticles'));

// ─── Animated page wrapper ────────────────────────────────────────────────────
function PageWrapper({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={reduced ? undefined : { opacity: 0, y: -8, filter: 'blur(4px)' }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Thin reading-progress bar under the header. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="no-print fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-primary-500 via-primary-300 to-white/80"
    />
  );
}

/** Jump to the top on route changes (but let ?project= modals and #hashes keep their place). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash]);
  return null;
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
// Desktop nav shows at lg (1024px+). Below that we switch to a hamburger menu
// so links never just vanish without a mobile fallback.
const navLinks = [
  { to: '/',             label: 'Home' },
  { to: '/services/',    label: 'Services & Pricing' },
  { to: '/work',         label: 'Work' },
  { to: '/blog',         label: 'Blog' },
  { to: '/sap-archive',  label: 'SAP archive' },
  { to: '/credentials',  label: 'Credentials' },
  { to: '/contact',      label: 'Contact' },
];

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  // Close the mobile drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Escape key + lock body scroll while open
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="no-print fixed top-0 left-0 right-0 z-50 w-full bg-surface-elevated/95 backdrop-blur-md border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">

        {/* Logo — same mark as favicon.svg */}
        <Link to="/" className="flex items-center gap-3 min-w-0 shrink-0" aria-label="Iederees Francis — home">
          <BrandLogo showWordmark={false} />
          <span className="font-bold text-sm tracking-wide text-white whitespace-nowrap">Iederees Francis</span>
        </Link>

        {/* Desktop nav — only when there is real room (lg+) */}
        <nav className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 flex-1" aria-label="Primary">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `text-sm font-semibold tracking-wide transition-colors whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop / tablet actions */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0">
          <ThemePicker />

          <Link
            to="/contact"
            className="hidden sm:inline-flex px-4 lg:px-6 py-2 lg:py-2.5 bg-white text-black text-xs font-bold tracking-wide rounded-full hover:bg-slate-200 transition-colors whitespace-nowrap"
          >
            Get a free quote
          </Link>

          {/* Hamburger — mobile + mid desktop when nav links are hidden */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} strokeWidth={2.25} /> : <Menu size={20} strokeWidth={2.25} />}
          </button>
        </div>
      </div>

      {/* Mobile / compact drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              className="lg:hidden fixed inset-0 top-16 sm:top-20 z-40 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              id={menuId}
              aria-label="Mobile primary"
              className="lg:hidden absolute left-0 right-0 top-full z-50 border-t border-white/10 bg-surface-elevated shadow-2xl shadow-black/40"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
                {navLinks.map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-sm font-semibold tracking-wide transition-colors ${
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                ))}

                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-4 py-3 text-xs font-bold tracking-wide text-black hover:bg-slate-200 transition-colors"
                >
                  Get a free quote
                </Link>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const linkClass = 'text-slate-400 hover:text-white transition-colors text-sm';
  return (
    <footer className="no-print relative z-10 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-sm text-white tracking-wide">Iederees Francis</p>
          <p className="text-xs text-slate-500 mt-1">Freelance web developer · Cape Town &amp; remote</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a href="mailto:iedereesfrancis@gmail.com" className={linkClass}>Email</a>
          <a href="https://www.linkedin.com/in/iederees-francis-936717392/" target="_blank" rel="noreferrer" className={linkClass}>LinkedIn</a>
          <Link to="/about" className={linkClass}>About</Link>
          <Link to="/blog" className={linkClass}>Blog</Link>
          <Link to="/sap-archive/" className={linkClass}>SAP archive</Link>
          <Link to="/development/" className={linkClass}>Build journal</Link>
          <Link to="/services/" className={linkClass}>Services &amp; Pricing</Link>
        </nav>

        <div className="flex items-center gap-4">
          <a href="https://x.com/nextgenwebdevs" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="X / Twitter"><Twitter size={16} /></a>
          <a href="https://instagram.com/nextgenerationwebdevs" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="Instagram"><Instagram size={16} /></a>
          <a href="https://youtube.com/channel/uc3cd_ossaxmwdtvfvxgxwgw" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="YouTube"><Youtube size={16} /></a>
          <p className="text-xs text-slate-600">© 2026 Iederees Francis · NextGenWebs</p>
        </div>
      </div>
    </footer>
  );
}


// ─── Animated Routes wrapper ──────────────────────────────────────────────────
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
        <Route path="/work" element={<PageWrapper><WorkPage /></PageWrapper>} />
        <Route path="/work/:slug" element={<PageWrapper><ProjectPage /></PageWrapper>} />
        <Route path="/projects/qualified-lead-research" element={<PageWrapper><LeadResearchProjectPage /></PageWrapper>} />
        <Route path="/services/qa-operations-review" element={<PageWrapper><QAOperationsReviewPage /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
        <Route path="/development" element={<PageWrapper><DevelopmentPage /></PageWrapper>} />
        <Route path="/blog" element={<PageWrapper><BlogIndexPage /></PageWrapper>} />
        <Route path="/blog/:slug" element={<PageWrapper><ArticlePage /></PageWrapper>} />
        <Route path="/sap-archive" element={<PageWrapper><SapArchiveLandingPage /></PageWrapper>} />
        <Route path="/sap-archive/check" element={<PageWrapper><SapArchiveQuizPage /></PageWrapper>} />
        <Route path="/sap-archive/guide" element={<PageWrapper><SapArchiveGuidePage /></PageWrapper>} />
        <Route path="/sap-archive/book" element={<PageWrapper><SapArchiveBookPage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
        <Route path="/credentials" element={<PageWrapper><CredentialsPage /></PageWrapper>} />
        <Route path="/admin-dashboard" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
        <Route path="/admin-dashbourd" element={<Navigate to="/admin-dashboard" replace />} />
      </Routes>
    </AnimatePresence>
    </Suspense>
  );
}

// ─── Optional 3D chrome ───────────────────────────────────────────────────────
// Custom cursor only for mouse users; particle backdrop only on capable desktops.
// Both are skipped for reduced motion / Data Saver / low-power devices (see useCan3D).
function Chrome3D({ isHome }: { isHome: boolean }) {
  const finePointer = useFinePointer();
  const can3D = useCan3D(1024);
  const reduced = useReducedMotion();
  return (
    <ErrorBoundary fallback={null}>
      <Suspense fallback={null}>
        {finePointer && !reduced && <CustomCursor />}
        {can3D && !isHome && (
          <div aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-60">
            <BackdropParticles />
          </div>
        )}
      </Suspense>
    </ErrorBoundary>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
// Note: the Router itself (BrowserRouter with the GitHub Pages basename) is
// provided by main.tsx, along with HelmetProvider for per-route SEO/meta
// tags — App only owns the chrome (nav/footer) and route table.
export default function App() {
  const location = useLocation();
  const { isVIPModalOpen, openVIPModal, closeVIPModal, loginMember, isAssessmentRunning, stopAssessment } = useMember();
  useAnalytics();

  useEffect(() => {
    const handleOpenModal = () => openVIPModal();
    window.addEventListener('open-vip-modal', handleOpenModal);
    return () => window.removeEventListener('open-vip-modal', handleOpenModal);
  }, [openVIPModal]);

  return (
    <div className="relative w-full min-h-screen bg-surface text-slate-100 overflow-x-hidden transition-colors duration-300">
      <ScrollToTop />
      <ScrollProgress />
      <div className="no-print">
        <Chrome3D isHome={location.pathname === '/'} />
      </div>
      <Suspense fallback={null}>
        <div className="no-print">
          {isAssessmentRunning && <MiniGame onClose={stopAssessment} />}
          <TerminalEasterEgg />
        </div>
      </Suspense>

      <Navbar />

      <main className="relative z-10">
        <AnimatedRoutes />
      </main>

      <Footer />

      {/* Floating NextGenWebs AI assistant — visible on all pages */}
      <div className="no-print">
        <NextGenWebsAssistant />
      </div>

      <MemberSignup 
        isOpen={isVIPModalOpen} 
        onClose={closeVIPModal} 
        onSuccess={loginMember} 
      />
    </div>
  );
}
