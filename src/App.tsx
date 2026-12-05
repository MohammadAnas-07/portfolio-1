import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MobileCta } from '@/components/MobileCta';
import { useReveal } from '@/hooks/useReveal';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Credentials } from '@/sections/Credentials';
import { GithubStats } from '@/sections/GithubStats';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Technologies } from '@/sections/Technologies';

export function App() {
  useReveal();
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
    </>
  );
}
