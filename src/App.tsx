import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortalDoors } from './components/PortalDoors';
import { About } from './components/About';
import { SelectedWork } from './components/SelectedWork';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Recognition } from './components/Recognition';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-theme-primary text-theme-primary relative transition-colors duration-200 overflow-x-clip">
        {/* Continuous GPU + Canvas Moving Atmospheric Backdrop */}
        <AmbientBackdrop />

        {/* Subtle Architectural Grid Overlay */}
        <div className="fixed inset-0 bg-grid-subtle pointer-events-none z-0 opacity-45" />

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <PortalDoors />
          <About />
          <SelectedWork />
          <Projects />
          <Skills />
          <Recognition />
          <Journey />
          <Contact />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
