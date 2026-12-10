import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MobileCta } from '@/components/MobileCta';
import { useReveal } from '@/hooks/useReveal';
import { smoothScrollQuery } from '@/lib/lenis';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Credentials } from '@/sections/Credentials';
import { GithubStats } from '@/sections/GithubStats';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Technologies } from '@/sections/Technologies';

const SmoothScroll = lazy(() =>
  import('@/components/SmoothScroll').then((m) => ({ default: m.SmoothScroll })),
);

export function App() {
  useReveal();
  const [smooth, setSmooth] = useState(false);

  // Load smooth scrolling on the first mouse movement or wheel, so it never competes with page load.
  useEffect(() => {
    if (!window.matchMedia(smoothScrollQuery).matches) return;
    const load = () => setSmooth(true);
    window.addEventListener('pointermove', load, { once: true, passive: true });
    window.addEventListener('wheel', load, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointermove', load);
      window.removeEventListener('wheel', load);
    };
  }, []);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <GithubStats />
        <Projects />
        <Technologies />
        <About />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
      {smooth && (
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
      )}
    </>
  );
}
