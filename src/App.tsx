import { ArrowUp } from 'lucide-react';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Numbers from './components/Numbers';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import { useScrollAnimation } from './hooks/useScrollAnimation';

function App() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-paper">
      <Navigation />
      <Header />
      <main>
        <Numbers />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-rule py-6">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Paul Vangelakos
          </p>
          <a
            href="#"
            className="link-draw inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors"
            aria-label="Back to top"
          >
            Top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
