import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  ABOUT_GROUPS,
  EXPERIENCE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './data/projects';
import { MobiusClock } from './components/MobiusClock';
import { ProjectModal } from './components/ProjectModal';
import { ProjectScreenArt } from './components/ProjectScreenArt';

type FilterTab = 'featured' | 'all' | ProjectCategory;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'all', label: 'All 12' },
  { id: 'product', label: 'Product UI' },
  { id: 'brand', label: 'Identity' },
  { id: 'research', label: 'Research' },
];

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [clockPaused, setClockPaused] = useState(false);
  const [workFilter, setWorkFilter] = useState<FilterTab>('featured');
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (workFilter === 'featured') return PROJECTS.filter((p) => p.featured);
    if (workFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === workFilter);
  }, [workFilter]);

  const handleOpenProject = (project: ProjectItem) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setActiveProject(project);
  };

  const handleCloseProject = () => {
    setActiveProject(null);
    requestAnimationFrame(() => lastTriggerRef.current?.focus());
  };

  const handleJumpToSection = (sectionId: string) => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <div className="min-h-screen bg-[#0c0c10] text-[#f0eff5]">
      {/* Top Bar Contract: Brand — 4 clean links — 1 primary action */}
      <header className="max-w-[72rem] mx-auto px-6 py-5 flex items-center justify-between gap-8 border-b border-[#272630]/80">
        <a
          href="#"
          className="font-display text-lg font-semibold tracking-tight text-[#f0eff5] whitespace-nowrap shrink-0"
        >
          Rohan Kumar
        </a>

        <nav aria-label="Main" className="hidden md:flex items-center gap-7 text-sm text-[#9e9cae]">
          <a
            href="#work"
            className="hover:text-[#f0eff5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Work
          </a>
          <a
            href="#experience"
            className="hover:text-[#f0eff5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Experience
          </a>
          <a
            href="#about"
            className="hover:text-[#f0eff5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#contact"
            className="hover:text-[#f0eff5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        <a
          href="mailto:rohankumar4213259@gmail.com"
          className="px-4 py-2 rounded-full bg-[#a990ff] hover:bg-[#b8a3ff] text-[#110d1e] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          Get in touch
        </a>
      </header>

      <main className="max-w-[72rem] mx-auto px-6">
        {/* Hero Split with Interactive 3D Möbius Clock */}
        <section className="pt-10 pb-14 lg:pt-14 lg:pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] items-center gap-12 lg:gap-10">
          <div className="max-w-xl">
            <p className="text-[15px] font-medium text-[#a990ff] mb-3">
              UI/UX designer in Kolkata
            </p>
            <h1 className="text-[clamp(2.9rem,6.5vw,5.2rem)] font-semibold tracking-[-0.03em] leading-[1.03] text-[#f0eff5] [text-wrap:balance] mb-5">
              Rohan Kumar
            </h1>
            <p className="text-[17px] leading-[1.65] text-[#9e9cae] mb-8 max-w-[52ch]">
              I combine a background in English Literature, qualitative research, and
              hands-on interface design—taking projects from wireframe to development
              handoff.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-7">
              <button
                type="button"
                onClick={() => handleOpenProject(PROJECTS[0])}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#f0eff5] hover:bg-white text-[#0c0c10] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore IRCTC prototype
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setClockPaused((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#2d2c38] hover:border-[#a990ff]/70 text-sm font-medium text-[#f0eff5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {clockPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Resume ring
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause ring
                  </>
                )}
              </button>
            </div>

            <p className="text-[13px] text-[#8d8b9c]">
              Drag the 3D Möbius ring to orbit · Click any card to inspect its case study
            </p>
          </div>

          <div className="w-full">
            <MobiusClock
              projects={PROJECTS}
              onSelectProject={handleOpenProject}
              paused={clockPaused}
              modalOpen={Boolean(activeProject)}
            />
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="py-16 lg:py-20 border-t border-[#272630]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <h2 className="text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-[#f0eff5]">
                Selected work
              </h2>
              <p className="text-[15px] text-[#9e9cae] mt-1.5">
                Click any project card to open details—or launch the live dark IRCTC prototype.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#14141b] border border-[#272630] self-start sm:self-auto"
              role="tablist"
              aria-label="Filter projects"
            >
              {FILTER_TABS.map((tab) => {
                const active = workFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWorkFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#252432] text-[#f0eff5]'
                        : 'text-[#9e9cae] hover:text-[#f0eff5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 ${
              filteredProjects.length === 4 || filteredProjects.length === 2
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-3'
            }`}
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`Open project: ${project.title}`}
                onClick={() => handleOpenProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenProject(project);
                  }
                }}
                className="group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#a990ff] focus-visible:outline-offset-4 rounded-xl"
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#101219] border border-white/10 mb-3.5 transition-transform duration-200 group-hover:-translate-y-1">
                  <div className="w-full h-full">
                    <ProjectScreenArt project={project} />
                  </div>
                  <div
                    className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(6,8,14,0.42) 0%, transparent 34%, rgba(6,8,14,0.9) 100%)',
                    }}
                  >
                    <div className="flex items-center justify-between text-xs text-white/85">
                      <span className="font-medium">{project.tag}</span>
                      <span className="font-mono-num text-white/70">{project.num}</span>
                    </div>
                    <div className="font-display text-[1.45rem] font-semibold leading-tight text-white">
                      {project.cardTitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#9e9cae] mb-1">
                  <span>{project.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{project.num}</span>
                  {project.startScreen && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#a990ff]">Interactive prototype</span>
                    </>
                  )}
                </div>
                <h3 className="text-[1.15rem] font-semibold text-[#f0eff5] group-hover:text-[#a990ff] transition-colors mb-1">
                  {project.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#9e9cae]">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 lg:py-20 border-t border-[#272630]">
          <h2 className="text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-[#f0eff5] mb-10">
            Experience
          </h2>
          <div>
            {EXPERIENCE.map((job) => (
              <div
                key={`${job.role}-${job.org}`}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-3 md:gap-10 py-7 border-t border-[#272630]"
              >
                <div>
                  <h3 className="text-xl font-semibold text-[#f0eff5] mb-1">
                    {job.role}, {job.org}
                  </h3>
                  <p className="text-[14px] text-[#9e9cae]">
                    {job.location} · <span className="font-mono-num">{job.period}</span>
                  </p>
                </div>
                <ul className="space-y-1.5 text-[15px] leading-relaxed text-[#c6c4d1] list-disc pl-5">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-16 lg:py-20 border-t border-[#272630]">
          <h2 className="text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-[#f0eff5] mb-10">
            About
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {ABOUT_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-xl font-semibold text-[#f0eff5] mb-2">
                  {group.title}
                </h3>
                <p className="text-[15px] leading-[1.68] text-[#9e9cae]">
                  {group.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Contact Footer */}
      <footer id="contact" className="border-t border-[#272630] mt-4">
        <div className="max-w-[72rem] mx-auto px-6 py-16 lg:py-20">
          <p className="text-[14px] text-[#9e9cae] mb-3">Work with me</p>
          <a
            href="mailto:rohankumar4213259@gmail.com"
            className="font-display text-[clamp(1.35rem,4.4vw,2.75rem)] font-semibold tracking-tight text-[#f0eff5] hover:text-[#a990ff] transition-colors underline underline-offset-8 decoration-[#2d2c3a] hover:decoration-[#a990ff] break-all"
          >
            rohankumar4213259@gmail.com
          </a>
          <div className="mt-12 pt-6 border-t border-[#272630] flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#8d8b9c]">
            <span>Rohan Kumar · UI/UX Designer · Kolkata</span>
            <div className="flex items-center gap-6">
              <a href="#work" className="hover:text-[#f0eff5] transition-colors">
                Work
              </a>
              <a href="#experience" className="hover:text-[#f0eff5] transition-colors">
                Experience
              </a>
              <a href="#about" className="hover:text-[#f0eff5] transition-colors">
                About
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={activeProject}
        onClose={handleCloseProject}
        onJumpToWork={() => handleJumpToSection('work')}
        onJumpToContact={() => handleJumpToSection('contact')}
      />
    </div>
  );
}
