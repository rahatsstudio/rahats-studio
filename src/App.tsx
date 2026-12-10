import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import type { ProjectItem } from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <div className="min-h-screen bg-white text-[#0f172a]">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Process />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
