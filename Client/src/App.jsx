import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Toast from "./components/Toast";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { lockScroll, useLenis } from "./hooks/useLenis";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");
  const toastTimer = useRef();
  const [theme, toggleTheme] = useTheme();
  useLenis();

  const done = useCallback(() => setLoading(false), []);
  const notify = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  useEffect(() => {
    lockScroll(loading);
    if (!loading) {
      // layout settles after the curtain opens; recalc pinned sections
      const t = setTimeout(() => ScrollTrigger.refresh(), 300);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => clearTimeout(t);
    }
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-page">
        Skip to content
      </a>
      <AnimatePresence>{loading && <Preloader key="preloader" onDone={done} />}</AnimatePresence>
      <ScrollProgress />
      <Cursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      {!loading && (
        <>
          <main id="main">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact notify={notify} />
          </main>
          <Footer />
        </>
      )}
      <Toast message={toast} />
    </MotionConfig>
  );
}
