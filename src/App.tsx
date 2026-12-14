import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArchitectureModal } from './components/ArchitectureModal';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { Project } from './data/portfolio';

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<Project | null>(null);
  const [charcoalMode, setCharcoalMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', charcoalMode);
  }, [charcoalMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        charcoalMode
          ? 'bg-graph-paper-charcoal text-paper'
          : 'bg-graph-paper-light text-ink'
      }`}
    >
      <Navbar
        onOpenCommandPalette={() => setCommandOpen(true)}
        charcoalMode={charcoalMode}
        onToggleTheme={() => setCharcoalMode((prev) => !prev)}
      />

      <main>
        <Hero />
        <ProjectsSection onInspectProject={setInspectedProject} />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onInspectProject={setInspectedProject}
      />

      <ArchitectureModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </div>
  );
}

export default App;
