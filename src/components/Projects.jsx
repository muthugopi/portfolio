import { motion as Motion } from 'framer-motion';
import { MagneticButton, SectionShell } from './MotionPrimitives';
import { staggerGroup } from './motionVariants';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'Authentication Site',
    label: 'Secure identity product',
    description: 'A polished MERN authentication platform with JWT flows, account states, responsive screens, and trustworthy product UX.',
    tags: ['React', 'Node.js', 'MySQL', 'JWT'],
    href: 'https://authentication-gray-five.vercel.app',
    gradient: 'from-cyan-300 via-violet-400 to-fuchsia-400',
    icon: 'bi-shield-lock-fill',
    stat: '01',
  },
  {
    title: 'Emix Community',
    label: 'Social collaboration',
    description: 'A community platform focused on publishing, discovery, moderation-ready structure, and mobile-first interaction.',
    tags: ['React', 'Tailwind', 'Express', 'REST'],
    href: 'https://emix-community.vercel.app',
    gradient: 'from-violet-300 to-pink-500',
    icon: 'bi-people-fill',
    className: '',
    stat: '02',
  },
  {
    title: 'FundFlow CLI',
    label: 'Terminal finance system',
    description: 'A C++ budgeting and transaction manager built for fast local workflows and clean file handling.',
    tags: ['C++', 'CLI', 'STL', 'File I/O'],
    href: 'https://github.com/muthugopi/fundflow',
    gradient: 'from-amber-300 to-orange-500',
    icon: 'bi-terminal-fill',
    stat: '03',
  },
  {
    title: 'Anonyms for RIT',
    label: 'Django Full-stack application',
    description: 'Anonyms is an exclusive platform for RIT students that allows them to post content anonymously',
    tags: ['Django', 'Bootstrap', 'MySQL', ' Javascript'],
    href:  'https://github.com/muthugopi/anonyms',
    gradient: 'from-amber-300 to-orange-500',
    icon: 'bi-incognito',
    stat: '04',
  },
  {
    title: 'Emix Notes',
    label: 'Notes Summerizer, Last minute notes',
    description: 'A site where student can generate exam focused and important 2-mark, 5-mark question by submitting their notes, .',
    tags: ['LaTeX', 'Tailwind', 'Javascript', 'LLM'],
    href: 'https://emix-notes.netlify.app',
    gradient: 'from-violet-300 to-pink-500',
    icon: 'bi-people-fill',
    className: '',
    stat: '05',
  },
  {
  title: 'ESP32 TinyML Signal Recognition',
  label: 'Edge AI, Waveform Classification',
  description: 'An ESP32-based TinyML tool that trains and classifies eight types of waveforms directly on the microcontroller, with a local web dashboard for CSV uploads, signal visualization, predictions and real-time OLED output.',
  tags: ['ESP32', 'C++', 'Python', 'TinyML', 'Machine Learning', 'Flask'],
  href: 'https://github.com/muthugopi/ESP32-TinyML-Signal-Recognition',
  gradient: 'from-emerald-400 to-cyan-600',
  icon: 'bi-cpu-fill',
  className: '',
  stat: '06',
},
];

function ProjectCard({ project, index }) {
  return (
    <Motion.article
      className="group glass-panel relative min-h-[25rem] overflow-hidden rounded-[2rem] p-6"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.75, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -10 }}
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.gradient}`} />
      <div className={`absolute -right-24 -top-20 h-72 w-72 rounded-full bg-gradient-to-br ${project.gradient} opacity-10 blur-3xl transition duration-500 group-hover:opacity-20`} />
      <div className="relative flex h-full flex-col justify-between gap-10">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-cyan-200/80"><i aria-hidden="true" className={`bi ${project.icon} text-sm`} />{project.label}</p>
              <h3 className="mt-5 max-w-2xl text-3xl font-black leading-none tracking-[-0.05em] text-white sm:text-4xl">
                {project.title}
              </h3>
            </div>
            <span className="text-5xl font-black tracking-[-0.08em] text-white/10">{project.stat}</span>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">{project.description}</p>
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs font-bold text-slate-300">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-7">
            {project.href ? (
              <MagneticButton
                href={project.href}
                external
                className="bg-white px-5 text-slate-950 hover:-translate-y-1 hover:bg-cyan-100"
              >
                Launch case <i aria-hidden="true" className="bi bi-arrow-up-right" />
              </MagneticButton>
            ) : (
              <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-slate-400">
                Deployment in progress
              </span>
            )}
          </div>
        </div>
      </div>
    </Motion.article>
  );
}

function Projects() {
  return (
    <SectionShell id="projects">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          align="left"
          eyebrow="Selected work"
          title="Bento showcases built to be scanned and remembered."
          description="Large project cards, layered glow, clear tags, and decisive calls to action make the work feel more like product launches than static portfolio tiles."
        />

        <Motion.div className="grid auto-rows-fr gap-5 md:grid-cols-2" variants={staggerGroup}>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </Motion.div>

        <Motion.div
          className="mt-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl sm:flex-row sm:items-center sm:justify-between"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="max-w-2xl text-base leading-7 text-slate-400">
            Each project prioritizes responsive craft, readable architecture, and an interface that feels finished.
          </p>
          <MagneticButton
            href="https://github.com/muthugopi"
            external
            className="border border-cyan-300/30 bg-cyan-300/10 px-5 text-cyan-100 hover:-translate-y-1 hover:bg-cyan-300 hover:text-slate-950"
          >
            <i aria-hidden="true" className="bi bi-github text-base" /> Explore GitHub
          </MagneticButton>
        </Motion.div>
      </div>
    </SectionShell>
  );
}

export default Projects;
